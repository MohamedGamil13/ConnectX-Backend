const cloudinary = require('cloudinary').v2;
const path = require('path');
const fs = require('fs');
const os = require('os');

// Configure once at module load time — harmless if env vars are absent.
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

/**
 * Returns true when all three Cloudinary credentials are present.
 */
const cloudinaryEnabled = () =>
  !!(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  );

/**
 * Upload a file buffer to Cloudinary.
 *
 * @param {Buffer}  buffer        - File contents.
 * @param {string}  originalname  - Original filename (used to derive public_id).
 * @param {string}  folder        - Cloudinary folder, e.g. 'connectx/materials'.
 * @returns {Promise<string>}     - Resolves with the permanent secure_url.
 */
function uploadBufferToCloudinary(buffer, originalname, folder) {
  return new Promise((resolve, reject) => {
    const ext = path.extname(originalname);
    const base = path.basename(originalname, ext).replace(/[^a-z0-9_-]/gi, '_');
    const public_id = `${Date.now()}-${base}`;

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'raw',
        folder,
        public_id,
        // Keep the original extension so the filename stays meaningful in the URL
        format: ext.replace('.', ''),
        use_filename: false,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result.secure_url);
      }
    );

    uploadStream.end(buffer);
  });
}

/**
 * Fallback: write buffer to disk when Cloudinary is not configured.
 * On Vercel the writable root is /tmp; locally we use the uploads dir.
 *
 * @param {Buffer}  buffer        - File contents.
 * @param {string}  originalname  - Original filename.
 * @param {string}  subfolder     - e.g. 'materials' | 'html' | 'tasks'.
 * @returns {{ localPath: string, filename: string }}
 */
function writeBufferToDisk(buffer, originalname, subfolder) {
  const ext = path.extname(originalname);
  const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
  const filename = `${unique}${ext}`;

  // On Vercel (read-only fs outside /tmp) always write to /tmp.
  const baseDir = process.env.VERCEL
    ? path.join(os.tmpdir(), subfolder)
    : path.join(__dirname, '../../uploads', subfolder);

  if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir, { recursive: true });

  const localPath = path.join(baseDir, filename);
  fs.writeFileSync(localPath, buffer);

  return { localPath, filename };
}

module.exports = { cloudinaryEnabled, uploadBufferToCloudinary, writeBufferToDisk };
