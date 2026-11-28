require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./src/config/db');
const User = require('./src/models/User');
const Session = require('./src/models/Session');
const RoadmapNode = require('./src/models/RoadmapNode');

const SEED_USERS = [
  {
    name: 'Youssef Hassan',
    email: 'admin1@connectx.dev',
    password: 'Password123!',
    role: 'admin',
    highestAttendedSession: 4,
    scores: { attendance: 35, tasks: 45, interactivity: 10 },
  },
  {
    name: 'Salma El-Sayed',
    email: 'admin2@connectx.dev',
    password: 'Password123!',
    role: 'admin',
    highestAttendedSession: 4,
    scores: { attendance: 35, tasks: 40, interactivity: 20 },
  },
  {
    name: 'Mohamed Gamil',
    email: 'admin3@connectx.dev',
    password: 'Password123!',
    role: 'admin',
    highestAttendedSession: 4,
    scores: { attendance: 35, tasks: 45, interactivity: 20 },
  },
  {
    name: 'Omar Abdelrahman',
    email: 'lead@connectx.dev',
    password: 'Password123!',
    role: 'team_lead',
    highestAttendedSession: 3,
    scores: { attendance: 30, tasks: 45, interactivity: 10 },
  },
  {
    name: 'Karim Mansour',
    email: 'member1@connectx.dev',
    password: 'Password123!',
    role: 'member',
    highestAttendedSession: 2,
    scores: { attendance: 30, tasks: 35, interactivity: 10 },
  },
  {
    name: 'Mariam Adel',
    email: 'member2@connectx.dev',
    password: 'Password123!',
    role: 'member',
    highestAttendedSession: 2,
    scores: { attendance: 25, tasks: 40, interactivity: 5 },
  },
  {
    name: 'Ziad Mostafa',
    email: 'member3@connectx.dev',
    password: 'Password123!',
    role: 'member',
    highestAttendedSession: 1,
    scores: { attendance: 20, tasks: 30, interactivity: 10 },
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
  await User.deleteMany({});
  await Session.deleteMany({});
  await RoadmapNode.deleteMany({});

  const createdUsers = [];
  for (const userData of SEED_USERS) {
    const user = new User(userData);
    await user.save();
    createdUsers.push(user);
  }

  const createdSessions = await Session.insertMany(SEED_SESSIONS);
  const createdNodes = await RoadmapNode.insertMany(SEED_ROADMAP_NODES);

  return {
    users: createdUsers.length,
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
