const https = require('https');
const http = require('http');
const xlsx = require('xlsx');
const User = require('../models/User');
const Session = require('../models/Session');
const Attendance = require('../models/Attendance');

const IGNORED_NAME_MARKERS = [
  'session date',
  'present per session',
  'total members',
];

function parseWorkbookRows(workbook) {
  const sheetName = workbook.SheetNames.includes('Back-End')
    ? 'Back-End'
    : workbook.SheetNames[0];
  return xlsx.utils.sheet_to_json(workbook.Sheets[sheetName], { defval: '' });
}

function parseAttendedValue(raw) {
  if (raw === undefined || raw === null) return null;
  const str = String(raw).trim();
  if (!str || str.toLowerCase() === 'nan' || str === '—' || str === '-') return null;
  const lower = str.toLowerCase();
  if (str === '✓' || lower === 'present' || lower === 'yes' || lower === 'true' || str === '1') {
    return true;
  }
  if (str === '✗' || lower === 'absent' || lower === 'no' || lower === 'false' || str === '0') {
    return false;
  }
  return null;
}

async function syncUserAttendanceStats(user, sessionMapById) {
  const records = await Attendance.find({ userId: user._id, attended: true });
  let highest = 0;
  for (const rec of records) {
    const sess = sessionMapById.get(String(rec.sessionId));
    if (sess && sess.sessionNumber > highest) {
      highest = sess.sessionNumber;
    }
  }
  user.highestAttendedSession = highest;
  user.scores.attendance = records.length * 10;
  user.scores.total =
    (user.scores.attendance || 0) +
    (user.scores.tasks || 0) +
    (user.scores.interactivity || 0);
  await user.save();
}

// POST /api/attendance/import  (admin only)
// Body: file (xlsx/csv) OR sheetsUrl (Google Sheets CSV export URL)
exports.importAttendance = async (req, res) => {
  try {
    let workbook;

    if (req.file) {
      // req.file.buffer is always populated because multer uses memoryStorage
      workbook = xlsx.read(req.file.buffer, { type: 'buffer' });
    } else if (req.body.sheetsUrl) {
      const url = req.body.sheetsUrl.trim();
      const rawData = await fetchUrl(url);
      workbook = xlsx.read(rawData, { type: 'buffer' });
    } else {
      return res
        .status(400)
        .json({ success: false, message: 'Provide a file or sheetsUrl' });
    }

    const rows = parseWorkbookRows(workbook);
    if (!rows.length) {
      return res.status(400).json({ success: false, message: 'Sheet is empty' });
    }

    const [allUsers, allSessions] = await Promise.all([
      User.find(),
      Session.find(),
    ]);

    const userByEmail = new Map();
    const userByName = new Map();
    allUsers.forEach((u) => {
      if (u.email) userByEmail.set(u.email.trim().toLowerCase(), u);
      if (u.name) userByName.set(u.name.trim().toLowerCase(), u);
    });

    const sessionByNumber = new Map();
    const sessionById = new Map();
    allSessions.forEach((s) => {
      sessionByNumber.set(s.sessionNumber, s);
      sessionById.set(String(s._id), s);
    });

    // Detect if sheet uses wide matrix columns (Session 1, Session 2, ...)
    const sampleKeys = Object.keys(rows[0] || {});
    const sessionCols = sampleKeys
      .map((key) => {
        const m = key.trim().match(/^Session\s*(\d+)$/i);
        return m ? { key, sessionNumber: Number(m[1]) } : null;
      })
      .filter(Boolean);

    const results = { imported: 0, skipped: 0, errors: [] };
    const touchedUsers = new Map();

    for (const rawRow of rows) {
      const name = String(rawRow.Name || rawRow.name || rawRow.NAME || '').trim();
      const email = String(rawRow.Email || rawRow.email || rawRow.EMAIL || '')
        .trim()
        .toLowerCase();

      // Ignore metadata/summary rows in wide matrix sheets
      if (sessionCols.length > 0) {
        if (
          !name ||
          IGNORED_NAME_MARKERS.some((marker) => name.toLowerCase().includes(marker))
        ) {
          results.skipped++;
          continue;
        }
      } else if (!email && !name) {
        results.skipped++;
        continue;
      }

      const user = (email && userByEmail.get(email)) || (name && userByName.get(name.toLowerCase()));
      if (!user) {
        results.errors.push(`No user found for ${email || name}`);
        results.skipped++;
        continue;
      }

      if (sessionCols.length > 0) {
        let rowHasUpdates = false;
        for (const col of sessionCols) {
          const parsed = parseAttendedValue(rawRow[col.key]);
          if (parsed === null) continue; // Ignore blank / NaN cells

          const session = sessionByNumber.get(col.sessionNumber);
          if (!session) continue;

          await Attendance.findOneAndUpdate(
            { userId: user._id, sessionId: session._id },
            { attended: parsed, importedBy: req.user._id },
            { new: true, upsert: true }
          );
          rowHasUpdates = true;
        }

        if (rowHasUpdates) {
          touchedUsers.set(String(user._id), user);
          results.imported++;
        } else {
          results.skipped++;
        }
      } else {
        // Fallback flat format: email, sessionNumber, attended
        const sessionNum = parseInt(
          rawRow.sessionNumber || rawRow.session_number || rawRow.Session || rawRow.SESSION || 0,
          10
        );
        if (!sessionNum) {
          results.skipped++;
          continue;
        }
        const session = sessionByNumber.get(sessionNum);
        if (!session) {
          results.errors.push(`No session found with sessionNumber: ${sessionNum}`);
          results.skipped++;
          continue;
        }
        const parsed = parseAttendedValue(
          rawRow.attended !== undefined
            ? rawRow.attended
            : rawRow.Attended !== undefined
            ? rawRow.Attended
            : 1
        );
        const attended = parsed === null ? true : parsed;

        await Attendance.findOneAndUpdate(
          { userId: user._id, sessionId: session._id },
          { attended, importedBy: req.user._id },
          { new: true, upsert: true }
        );
        touchedUsers.set(String(user._id), user);
        results.imported++;
      }
    }

    for (const user of touchedUsers.values()) {
      await syncUserAttendanceStats(user, sessionById);
    }

    res.json({ success: true, data: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/attendance/matrix  (admin only)
exports.getAttendanceMatrix = async (req, res) => {
  try {
    const [sessions, members, records] = await Promise.all([
      Session.find().sort({ sessionNumber: 1 }).select('sessionNumber title isUnlocked rootCategory'),
      User.find({ role: { $in: ['member', 'team_lead'] } })
        .sort({ name: 1 })
        .select('name email role highestAttendedSession unlockedSessions scores'),
      Attendance.find(),
    ]);

    const sessionNumById = new Map();
    sessions.forEach((s) => sessionNumById.set(String(s._id), s.sessionNumber));

    const recordsByUser = new Map();
    records.forEach((rec) => {
      const uid = String(rec.userId);
      const sNum = sessionNumById.get(String(rec.sessionId));
      if (!sNum) return;
      if (!recordsByUser.has(uid)) recordsByUser.set(uid, {});
      recordsByUser.get(uid)[sNum] = rec.attended;
    });

    const totalSessions = sessions.length || 13;
    const matrixMembers = members.map((m) => {
      const attendanceBySession = recordsByUser.get(String(m._id)) || {};
      const values = Object.values(attendanceBySession);
      const attendedCount = values.filter((v) => v === true).length;
      const markedCount = values.length;
      const attendancePercent =
        markedCount > 0 ? Math.round((attendedCount / markedCount) * 100) : 0;

      return {
        _id: m._id,
        name: m.name,
        email: m.email,
        role: m.role,
        highestAttendedSession: m.highestAttendedSession || 0,
        unlockedSessions: m.unlockedSessions || [],
        scores: m.scores || { attendance: 0, tasks: 0, interactivity: 0, total: 0 },
        attendanceBySession,
        attendedCount,
        markedCount,
        totalSessions,
        attendancePercent,
      };
    });

    res.json({
      success: true,
      data: {
        sessions,
        members: matrixMembers,
      },
    });
  } catch (err) {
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
