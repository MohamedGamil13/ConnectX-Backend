require('dotenv').config();
const connectDB = require('./src/config/db');
const User = require('./src/models/User');
const Session = require('./src/models/Session');
const RoadmapNode = require('./src/models/RoadmapNode');
const Material = require('./src/models/Material');
const Attendance = require('./src/models/Attendance');
const TaskSubmission = require('./src/models/TaskSubmission');
const InteractivityLog = require('./src/models/InteractivityLog');

const DEFAULT_PASSWORD = 'Password123!';
const DEFAULT_SCORES = { attendance: 0, tasks: 0, interactivity: 0 };

const SEED_USERS = [
  // Admins (3)
  {
    name: 'Mohamed Gamil',
    email: 'mohamed.gamil.khalaf1@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'admin',
    highestAttendedSession: 1,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Youssif Ragheb',
    email: 'youssifragheb838@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'admin',
    highestAttendedSession: 1,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Omar Bahey',
    email: 'omar.bahey@hotmail.com',
    password: DEFAULT_PASSWORD,
    role: 'admin',
    highestAttendedSession: 1,
    scores: { ...DEFAULT_SCORES },
  },

  // Members (22)
  {
    name: 'Joudy Tamer Abdelhameed',
    email: 'joudyytamer@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Yousef Ali',
    email: 'youssef2006ali@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Mostafa Ismail Mostafa',
    email: 'mostafa.ismail@connectx.dev',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Yassin Ehab Mohamed',
    email: 'yehab788@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Amr Mohammed Rashad',
    email: 'amr.mohammed.cyber@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Mohamed Youssef',
    email: 'mohamedelkayaly2000@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Ahmed Ayman Mohamed',
    email: 'ahmed.ayman@connectx.dev',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Ehab Ahmed Owais',
    email: 'ehabahmedowais@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Myram Mansour Mahjoub',
    email: 'maramalmahel060@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Thomas Yacoub Adly',
    email: 'thomasxv50@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Abdelrahman Mohamed Talat',
    email: 'abdelrahman.talat.98@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Malak Ahmed Goher',
    email: 'malak.goher2008@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'انس احمد عقل',
    email: 'anasakl2007@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Abdelrahman Mounir Eltaly',
    email: 'abdelrahmanmounir07@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Moaaz Tarek Abdelwahab',
    email: 'badrmoaaz965@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Abdullah Ail Ramadan',
    email: 'abdallahramadanali8899@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'SeifAllah Mohamed Mostafa',
    email: 'seifmohamedd0@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Nouraddin Mohamed Ali',
    email: 'noureldeennada07@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Eslam Amr Mosaad',
    email: 'eslamthabt110@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Toqa Esam Amir',
    email: 'toqaesso@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Ahmed Tharwat Mohammed',
    email: 'ahmed_tharwat_@outlook.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
  {
    name: 'Saif Eldin Yasser',
    email: 'ultimatecreeper1@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
];

const SEED_SESSIONS = [
  {
    sessionNumber: 1,
    title: 'JS Basics & Core Request Lifecycle',
    rootCategory: 'Logic',
    description: 'Closures, async/await, event loop, and Node.js runtime fundamentals.',
    isUnlocked: true,
    taskOpened: true,
    taskTitle: 'Task 01: Async Event Loop & CLI Utility',
    taskPrompt:
      'Build a Node.js CLI utility that reads a JSON dataset asynchronously, transforms records, and writes an output summary with proper error handling.',
    taskDueDate: 'Oct 24, 23:59',
  },
  {
    sessionNumber: 2,
    title: 'Node & Express + REST APIs',
    rootCategory: 'Logic',
    description: 'Middleware pipelines, routing, RESTful resource modeling & error handling.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 02: Build a RESTful Task Manager API',
    taskPrompt:
      'Create an Express.js application exposing CRUD endpoints for /api/tasks. Include request validation middleware, proper HTTP status codes (200, 201, 400, 404), and a centralized error-handling middleware.',
    taskDueDate: 'Nov 02, 23:59',
  },
  {
    sessionNumber: 3,
    title: 'Webhooks, Message Queues & Third-Party Integrations',
    rootCategory: 'External Services & Systems',
    description: 'External APIs, webhook signature verification, and background job queues.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 03: Webhook Receiver & Background Job',
    taskPrompt:
      'Implement a verified webhook endpoint that enqueues an async processing job and logs delivery retries.',
    taskDueDate: 'Nov 09, 23:59',
  },
  {
    sessionNumber: 4,
    title: 'MongoDB, Mongoose & Relational Modeling',
    rootCategory: 'Data',
    description: 'Schema design, Mongoose validation, indexing, and aggregation pipelines.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 04: Schema Design & Aggregation API',
    taskPrompt:
      'Model a committee attendance and scoring schema in Mongoose and implement an aggregation endpoint.',
    taskDueDate: 'Nov 16, 23:59',
  },
];

const SEED_ROADMAP_NODES = [
  // Root 1: Logic
  {
    title: 'JS Basics',
    description: 'Closures, async/await, event loop & ES6+ primitives.',
    rootCategory: 'Logic',
    sessionNumber: 1,
    order: 1,
  },
  {
    title: 'Node & Express',
    description: 'Middleware pipelines, routing & error handling.',
    rootCategory: 'Logic',
    sessionNumber: 2,
    order: 2,
  },
  {
    title: 'Auth',
    description: 'JWT, OAuth2 flows, hashing & RBAC guards.',
    rootCategory: 'Logic',
    sessionNumber: 3,
    order: 3,
  },
  {
    title: 'Clean Architecture',
    description: 'Domain-driven design, DI & testable boundaries.',
    rootCategory: 'Logic',
    sessionNumber: 4,
    order: 4,
  },
  // Root 2: External Services & Systems
  {
    title: 'REST APIs',
    description: 'Resource modeling, pagination & status semantics.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 2,
    order: 1,
  },
  {
    title: 'Redis Caching',
    description: 'Cache-aside patterns, TTLs & invalidation.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 3,
    order: 2,
  },
  {
    title: 'Queues',
    description: 'Background workers, BullMQ & retry strategies.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 3,
    order: 3,
  },
  {
    title: 'Docker',
    description: 'Multi-stage builds, compose & container networking.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 4,
    order: 4,
  },
  // Root 3: Data
  {
    title: 'SQL',
    description: 'Relational schemas, joins & ACID transactions.',
    rootCategory: 'Data',
    sessionNumber: 4,
    order: 1,
  },
  {
    title: 'MongoDB',
    description: 'Document modeling, Mongoose & schema validation.',
    rootCategory: 'Data',
    sessionNumber: 4,
    order: 2,
  },
  {
    title: 'Indexing',
    description: 'B-Trees, compound indexes & query plans.',
    rootCategory: 'Data',
    sessionNumber: 4,
    order: 3,
  },
  {
    title: 'Aggregation',
    description: 'Pipelines, grouping stages & analytical queries.',
    rootCategory: 'Data',
    sessionNumber: 4,
    order: 4,
  },
];

async function seedDatabase() {
  await Promise.all([
    User.deleteMany({}),
    Session.deleteMany({}),
    RoadmapNode.deleteMany({}),
    Material.deleteMany({}),
    Attendance.deleteMany({}),
    TaskSubmission.deleteMany({}),
    InteractivityLog.deleteMany({}),
  ]);

  const createdUsers = [];
  for (const userData of SEED_USERS) {
    const user = new User(userData);
    await user.save();
    createdUsers.push(user);
  }

  const createdSessions = await Session.insertMany(SEED_SESSIONS);
  const createdNodes = await RoadmapNode.insertMany(SEED_ROADMAP_NODES);

  return {
    admins: createdUsers.filter((u) => u.role === 'admin').length,
    members: createdUsers.filter((u) => u.role === 'member').length,
    totalUsers: createdUsers.length,
    sessions: createdSessions.length,
    roadmapNodes: createdNodes.length,
  };
}

if (require.main === module) {
  connectDB()
    .then(seedDatabase)
    .then((summary) => {
      console.log('Seed completed:', summary);
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed failed:', err);
      process.exit(1);
    });
}

module.exports = { seedDatabase, SEED_USERS, SEED_SESSIONS, SEED_ROADMAP_NODES };
