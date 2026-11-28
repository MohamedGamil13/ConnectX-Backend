const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure upload directories exist
const materialDir = path.join(__dirname, '../../uploads/materials');
const htmlDir = path.join(__dirname, '../../uploads/html');
const taskDir = path.join(__dirname, '../../uploads/tasks');

[materialDir, htmlDir, taskDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// --- Material storage (doc/docx/ppt/pptx/pdf/zip) ---
const materialStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, materialDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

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

exports.uploadMaterial = multer({
  storage: materialStorage,
  fileFilter: materialFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
}).single('file');

// --- HTML explainer storage ---
const htmlStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, htmlDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const htmlFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === '.html' || file.mimetype === 'text/html') {
    cb(null, true);
  } else {
    cb(new Error('Only .html files are allowed for interactive explainers'), false);
  }
};

exports.uploadHtml = multer({
  storage: htmlStorage,
  fileFilter: htmlFilter,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB
}).single('file');

// --- Task submission storage (.zip only) ---
const taskStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, taskDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const taskFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const zipMimes = ['application/zip', 'application/x-zip-compressed', 'application/octet-stream'];
  if (ext === '.zip' || zipMimes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only .zip files are allowed for task submissions'), false);
  }
};

exports.uploadTask = multer({
  storage: taskStorage,
  fileFilter: taskFilter,
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB
}).single('file');

// --- Attendance sheet storage (.xlsx/.csv) ---
const attendanceDir = path.join(__dirname, '../../uploads/attendance');
if (!fs.existsSync(attendanceDir)) fs.mkdirSync(attendanceDir, { recursive: true });

const attendanceStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, attendanceDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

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

exports.uploadAttendance = multer({
  storage: attendanceStorage,
  fileFilter: attendanceFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
}).single('file');

// --- Unified content upload (routes .html to /uploads/html and docs/pdf/ppt/zip to /uploads/materials) ---
const contentStorage = multer.diskStorage({
  destination: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, ext === '.html' ? htmlDir : materialDir);
  },
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const contentFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const allowedExts = ['.doc', '.docx', '.ppt', '.pptx', '.pdf', '.zip', '.html'];
  if (allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only .doc, .docx, .ppt, .pptx, .pdf, .zip, or .html files are allowed'), false);
  }
};

exports.uploadContent = multer({
  storage: contentStorage,
  fileFilter: contentFilter,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
}).single('file');
