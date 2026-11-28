const multer = require('multer');
const path = require('path');

// ---------------------------------------------------------------------------
// Always use memoryStorage so the uploaded file is available as `req.file.buffer`
// regardless of environment (Vercel serverless, local dev, etc.).
// Controllers decide whether to push the buffer to Cloudinary or write it to
// disk / /tmp as a fallback.
// ---------------------------------------------------------------------------
const memoryStorage = multer.memoryStorage();

// --- Shared filter helpers --------------------------------------------------

const materialFilter = (_req, file, cb) => {
  const allowed = [
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/pdf',
    'application/zip',
    'application/x-zip-compressed',
    'application/octet-stream',
  ];
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExts = ['.doc', '.docx', '.ppt', '.pptx', '.pdf', '.zip'];
  if (allowed.includes(file.mimetype) || allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only .doc, .docx, .ppt, .pptx, .pdf, .zip files are allowed'), false);
  }
};

const htmlFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === '.html' || file.mimetype === 'text/html') {
    cb(null, true);
  } else {
    cb(new Error('Only .html files are allowed for interactive explainers'), false);
  }
};

const taskFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const zipMimes = ['application/zip', 'application/x-zip-compressed', 'application/octet-stream'];
  if (ext === '.zip' || zipMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only .zip files are allowed for task submissions'), false);
  }
};

const attendanceFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowed = ['.xlsx', '.csv', '.xls'];
  if (
    allowed.includes(ext) ||
    file.mimetype === 'text/csv' ||
    file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ) {
    cb(null, true);
  } else {
    cb(new Error('Only .xlsx, .xls, or .csv files are allowed'), false);
  }
};

const contentFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExts = ['.doc', '.docx', '.ppt', '.pptx', '.pdf', '.zip', '.html'];
  if (allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only .doc, .docx, .ppt, .pptx, .pdf, .zip, or .html files are allowed'), false);
  }
};

// --- Multer instances -------------------------------------------------------

exports.uploadMaterial = multer({
  storage: memoryStorage,
  fileFilter: materialFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
}).single('file');

exports.uploadHtml = multer({
  storage: memoryStorage,
  fileFilter: htmlFilter,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB
}).single('file');

exports.uploadTask = multer({
  storage: memoryStorage,
  fileFilter: taskFilter,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB
}).single('file');

exports.uploadAttendance = multer({
  storage: memoryStorage,
  fileFilter: attendanceFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
}).single('file');

// Unified content upload — routes HTML to 'html' subfolder, rest to 'materials'
exports.uploadContent = multer({
  storage: memoryStorage,
  fileFilter: contentFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
}).single('file');
