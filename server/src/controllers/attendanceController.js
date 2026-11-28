const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');
const xlsx = require('xlsx');
const User = require('../models/User');
const Session = require('../models/Session');
const Attendance = require('../models/Attendance');

/**
 * Parse a workbook (from file or URL) into an array of row objects.
 * Expects columns: email (or Email), sessionNumber (or Session), attended (or Attended, 1/true/'yes')
 */
function parseWorkbook(workbook) {
  const sheetName = workbook.SheetNames[0];
  const rows = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: '' });
  return rows;
}

function normaliseRow(row) {
  // Accept flexible column names
  const email =
    (row.email || row.Email || row.EMAIL || '').toString().trim().toLowerCase();
  const sessionNum = parseInt(
    row.sessionNumber || row.session_number || row.Session || row.SESSION || 0,
    10
  );
  const attendedRaw =
    row.attended !== undefined
      ? row.attended
      : row.Attended !== undefined
      ? row.Attended
      : row.ATTENDED !== undefined
      ? row.ATTENDED
      : 1;
  const attended =
    attendedRaw === true ||
    attendedRaw === 1 ||
    String(attendedRaw).toLowerCase() === 'yes' ||
    String(attendedRaw).toLowerCase() === 'true' ||
    String(attendedRaw) === '1';

  return { email, sessionNum, attended };
}

// POST /api/attendance/import  (admin only)
// Body: file (xlsx/csv) OR sheetsUrl (Google Sheets CSV export URL)
exports.importAttendance = async (req, res) => {
  try {
    let workbook;

    if (req.file) {
      // Parse uploaded file
      workbook = xlsx.readFile(req.file.path);
    } else if (req.body.sheetsUrl) {
      // Fetch Google Sheets CSV export URL
      const url = req.body.sheetsUrl.trim();
      const rawData = await fetchUrl(url);
      workbook = xlsx.read(rawData, { type: 'buffer' });
    } else {
      return res
        .status(400)
        .json({ success: false, message: 'Provide a file or sheetsUrl' });
    }

    const rows = parseWorkbook(workbook);
    if (!rows.length) {
      return res.status(400).json({ success: false, message: 'Sheet is empty' });
    }

    const results = { imported: 0, skipped: 0, errors: [] };

    for (const rawRow of rows) {
      const { email, sessionNum, attended } = normaliseRow(rawRow);
      if (!email || !sessionNum) {
        results.skipped++;
        continue;
      }

      const user = await User.findOne({ email });
      if (!user) {
        results.errors.push(`No user found for email: ${email}`);
        results.skipped++;
        continue;
      }

      const session = await Session.findOne({ sessionNumber: sessionNum });
      if (!session) {
        results.errors.push(`No session found with sessionNumber: ${sessionNum}`);
        results.skipped++;
        continue;
      }

      // Upsert attendance record
      await Attendance.findOneAndUpdate(
        { userId: user._id, sessionId: session._id },
        { attended, importedBy: req.user._id },
        { new: true, upsert: true }
      );

      if (attended) {
        // Update highestAttendedSession
        if (sessionNum > (user.highestAttendedSession || 0)) {
          user.highestAttendedSession = sessionNum;
        }

        // Recalculate attendance score: 10 pts per attended session
        const attendedCount = await Attendance.countDocuments({
          userId: user._id,
          attended: true,
        });
        user.scores.attendance = attendedCount * 10;
        user.scores.total =
          (user.scores.attendance || 0) +
          (user.scores.tasks || 0) +
          (user.scores.interactivity || 0);

        await user.save();
      }

      results.imported++;
    }

    res.json({ success: true, data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Helper: fetch a URL (following redirects up to 5 hops) and return a Buffer
function fetchUrl(url, redirectsLeft = 5) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    client
      .get(url, (resp) => {
        if (
          resp.statusCode >= 300 &&
          resp.statusCode < 400 &&
          resp.headers.location &&
          redirectsLeft > 0
        ) {
          const nextUrl = new URL(resp.headers.location, url).toString();
          resp.resume();
          return resolve(fetchUrl(nextUrl, redirectsLeft - 1));
        }
        if (resp.statusCode >= 400) {
          resp.resume();
          return reject(new Error(`Failed to fetch URL (HTTP ${resp.statusCode})`));
        }
        const chunks = [];
        resp.on('data', (c) => chunks.push(c));
        resp.on('end', () => resolve(Buffer.concat(chunks)));
        resp.on('error', reject);
      })
      .on('error', reject);
  });
}
