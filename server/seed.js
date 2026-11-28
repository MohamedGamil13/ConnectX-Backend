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

  // Members (23)
  {
    name: 'Amira Ahmed Ismail',
    email: 'amiranothing79@gmail.com',
    password: DEFAULT_PASSWORD,
    role: 'member',
    highestAttendedSession: 0,
    scores: { ...DEFAULT_SCORES },
  },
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
    title: 'Intro & Backend Roadmap',
    rootCategory: 'Logic',
    description: 'Client-Server model, HTTP request-response lifecycle, and backend engineering responsibilities.',
    isUnlocked: true,
    taskOpened: true,
    taskTitle: 'Task 01: HTTP Lifecycle & Backend Architecture Brief',
    taskPrompt:
      'Trace a complete HTTP request-response cycle from browser to backend server and document status codes, headers, and routing responsibilities.',
    taskDueDate: 'Week 01',
  },
  {
    sessionNumber: 2,
    title: 'Git & GitHub',
    rootCategory: 'Logic',
    description: 'Version control (init, add, commit), branches, Pull Requests, and collaborative workflows.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 02: Feature Branch & Pull Request Workflow',
    taskPrompt:
      'Initialize a repository, create a feature branch, make atomic commits, and open a clean Pull Request.',
    taskDueDate: 'Week 02',
  },
  {
    sessionNumber: 3,
    title: 'JS Basics 1: Core Foundations',
    rootCategory: 'Logic',
    description: 'Variables (let, const), data types, conditionals, loops, and reusable functions.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 03: JavaScript Core Foundations Exercises',
    taskPrompt:
      'Implement a set of pure utility functions using let/const, conditionals, loops, and clean function decomposition.',
    taskDueDate: 'Week 03',
  },
  {
    sessionNumber: 4,
    title: 'JS Basics 2: Arrays & Objects',
    rootCategory: 'Data',
    description: 'Array methods (.map, .filter, .find), object structuring, and ES module import/export.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 04: Data Transformation with Arrays & Objects',
    taskPrompt:
      'Normalize and transform a JSON dataset using .map, .filter, .find, destructuring, and ES modules.',
    taskDueDate: 'Week 04',
  },
  {
    sessionNumber: 5,
    title: 'JS Basics 3: Async JavaScript',
    rootCategory: 'External Services & Systems',
    description: 'Event loop execution, Promises, async/await, and try/catch error handling.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 05: Async Public API Client',
    taskPrompt:
      'Consume a live third-party REST API using async/await and fetch with proper try/catch failure handling.',
    taskDueDate: 'Week 05',
  },
  {
    sessionNumber: 6,
    title: 'Node.js 1: Runtime & HTTP Server',
    rootCategory: 'Logic',
    description: 'V8 engine, Event Loop internals, npm, and building servers with the built-in http module.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 06: Native Node.js HTTP Server',
    taskPrompt:
      'Build an HTTP server using Node.js built-in http module handling multiple routes and JSON responses.',
    taskDueDate: 'Week 06',
  },
  {
    sessionNumber: 7,
    title: 'Node.js 2: In-Memory CRUD',
    rootCategory: 'Logic',
    description: 'Handling GET, POST, PUT, DELETE, URL routing, and in-memory state management.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 07: In-Memory CRUD API',
    taskPrompt:
      'Implement full GET, POST, PUT, DELETE operations backed by an in-memory array/object store.',
    taskDueDate: 'Week 07',
  },
  {
    sessionNumber: 8,
    title: 'Express & DB 1: Express Basics',
    rootCategory: 'Logic',
    description: 'Express setup, clean routing, req.params, req.query, req.body, and middleware pipelines.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 08: Express Routing & Middleware Pipeline',
    taskPrompt:
      'Refactor an HTTP API into Express.js using modular routers, request logging middleware, and param/query parsing.',
    taskDueDate: 'Week 08',
  },
  {
    sessionNumber: 9,
    title: 'Express & DB 2: Databases & Connecting to DB',
    rootCategory: 'Data',
    description: 'SQL vs. NoSQL comparison, schema modeling, and replacing in-memory arrays with persistent MongoDB/PostgreSQL queries.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 09: Persistent Database Integration',
    taskPrompt:
      'Connect your Express API to a persistent MongoDB/PostgreSQL database and replace in-memory arrays with real queries.',
    taskDueDate: 'Week 09',
  },
  {
    sessionNumber: 10,
    title: 'Express & DB 3: Users & Login',
    rootCategory: 'Logic',
    description: 'User registration, password hashing (bcrypt), JWT authentication, and protected routes.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 10: JWT Authentication & Protected Routes',
    taskPrompt:
      'Implement user registration, bcrypt password hashing, JWT login, and auth middleware.',
    taskDueDate: 'Week 10',
  },
  {
    sessionNumber: 11,
    title: 'Express & DB 4: Error Handling & Postman',
    rootCategory: 'External Services & Systems',
    description: 'Centralized error middleware, input validation, layered architecture (routes/controllers), and Postman testing.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 11: Centralized Error Handling & Postman Suite',
    taskPrompt:
      'Add centralized error middleware, request validation, and export a Postman collection verifying all endpoints.',
    taskDueDate: 'Week 11',
  },
  {
    sessionNumber: 12,
    title: 'Simple Complete App (Capstone)',
    rootCategory: 'Logic',
    description: 'End-to-end RESTful backend service integrating Express, persistent DB, auth, and error handling.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 12: Capstone Backend Service',
    taskPrompt:
      'Deliver a complete, production-structured REST API with authentication, persistent data layer, and error handling.',
    taskDueDate: 'Week 12',
  },
  {
    sessionNumber: 13,
    title: 'AI for Backend Engineers',
    rootCategory: 'External Services & Systems',
    description: 'Prompt engineering for API design, boilerplate generation, debugging, code review, and unit testing with AI.',
    isUnlocked: false,
    taskOpened: false,
    taskTitle: 'Task 13: AI-Assisted API Design & Test Suite',
    taskPrompt:
      'Use AI workflows to generate, review, and write automated unit/integration tests for a backend service.',
    taskDueDate: 'Week 13',
  },
];

const SEED_ROADMAP_NODES = [
  // Root 1: Logic (12 nodes)
  {
    title: 'Intro & Backend Roadmap',
    description: 'Client-Server model, HTTP request-response lifecycle, and backend engineering responsibilities.',
    rootCategory: 'Logic',
    sessionNumber: 1,
    order: 1,
  },
  {
    title: 'Git & GitHub',
    description: 'Version control (init, add, commit), branches, Pull Requests, and collaborative workflows.',
    rootCategory: 'Logic',
    sessionNumber: 2,
    order: 2,
  },
  {
    title: 'JS Basics 1: Core Foundations',
    description: 'Variables (let, const), data types, conditionals, loops, and reusable functions.',
    rootCategory: 'Logic',
    sessionNumber: 3,
    order: 3,
  },
  {
    title: 'JS Basics 2: Arrays & Objects',
    description: 'Array methods (.map, .filter, .find), object structuring, and ES module import/export.',
    rootCategory: 'Logic',
    sessionNumber: 4,
    order: 4,
  },
  {
    title: 'JS Basics 3: Async JavaScript',
    description: 'Event loop execution, Promises, async/await, and try/catch error handling.',
    rootCategory: 'Logic',
    sessionNumber: 5,
    order: 5,
  },
  {
    title: 'Node.js 1: Runtime & HTTP Server',
    description: 'V8 engine, Event Loop internals, npm, and building servers with the built-in http module.',
    rootCategory: 'Logic',
    sessionNumber: 6,
    order: 6,
  },
  {
    title: 'Node.js 2: In-Memory CRUD',
    description: 'Handling GET, POST, PUT, DELETE, URL routing, and in-memory state management.',
    rootCategory: 'Logic',
    sessionNumber: 7,
    order: 7,
  },
  {
    title: 'Express & DB 1: Express Basics',
    description: 'Express setup, clean routing, req.params, req.query, req.body, and middleware pipelines.',
    rootCategory: 'Logic',
    sessionNumber: 8,
    order: 8,
  },
  {
    title: 'Express & DB 3: Users & Login',
    description: 'User registration, password hashing (bcrypt), JWT authentication, and protected routes.',
    rootCategory: 'Logic',
    sessionNumber: 10,
    order: 9,
  },
  {
    title: 'Express & DB 4: Error Handling & Postman',
    description: 'Centralized error middleware, input validation, layered architecture (routes/controllers), and Postman testing.',
    rootCategory: 'Logic',
    sessionNumber: 11,
    order: 10,
  },
  {
    title: 'Simple Complete App (Capstone)',
    description: 'End-to-end RESTful backend service integrating Express, persistent DB, auth, and error handling.',
    rootCategory: 'Logic',
    sessionNumber: 12,
    order: 11,
  },
  {
    title: 'AI for Backend Engineers',
    description: 'Prompt engineering for API design, boilerplate generation, debugging, code review, and unit testing with AI.',
    rootCategory: 'Logic',
    sessionNumber: 13,
    order: 12,
  },

  // Root 2: External Services & Systems (4 nodes)
  {
    title: 'Client-Server & HTTP Lifecycle',
    description: 'Request/response headers, status codes, and browser-to-server communication.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 1,
    order: 1,
  },
  {
    title: 'External Public APIs Integration',
    description: 'Consuming live third-party REST APIs via fetch/HTTP clients and handling network failures.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 5,
    order: 2,
  },
  {
    title: 'API Verification & Postman Suites',
    description: 'Automated endpoint verification, environment variables, and API contract testing.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 11,
    order: 3,
  },
  {
    title: 'AI-Assisted Testing & Code Review',
    description: 'Automated unit/integration test generation and static verification workflows.',
    rootCategory: 'External Services & Systems',
    sessionNumber: 13,
    order: 4,
  },

  // Root 3: Data (4 nodes)
  {
    title: 'Structured Data & Object Modeling',
    description: 'Transforming, filtering, and normalizing JSON collections in memory.',
    rootCategory: 'Data',
    sessionNumber: 4,
    order: 1,
  },
  {
    title: 'In-Memory State & Data Operations',
    description: 'Temporary array/object stores and CRUD state mutations.',
    rootCategory: 'Data',
    sessionNumber: 7,
    order: 2,
  },
  {
    title: 'Express & DB 2: Databases & Connecting to DB',
    description: 'SQL vs. NoSQL comparison, schema modeling, and replacing in-memory arrays with persistent MongoDB/PostgreSQL queries.',
    rootCategory: 'Data',
    sessionNumber: 9,
    order: 3,
  },
  {
    title: 'Capstone Persistent Data Layer',
    description: 'Production data persistence, relational/document modeling, and query reliability.',
    rootCategory: 'Data',
    sessionNumber: 12,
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
