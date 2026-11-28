export const mockCurrentUser = {
  id: 'u-1',
  name: 'Youssef Hassan',
  email: 'youssef.hassan@connectx.dev',
  role: 'admin',
  scores: {
    attendance: 30,
    tasks: 40,
    interactivity: 15,
    total: 85,
  },
};

export const mockRoadmapRoots = [
  {
    id: 'logic',
    index: '01',
    title: 'Logic',
    nodes: [
      { id: 'l-1', sessionCode: 'S01', sessionNumber: 1, title: 'Intro & Backend Roadmap', description: 'Client-Server model, HTTP request-response lifecycle, and backend engineering responsibilities.', status: 'completed' },
      { id: 'l-2', sessionCode: 'S02', sessionNumber: 2, title: 'Git & GitHub', description: 'Version control (init, add, commit), branches, Pull Requests, and collaborative workflows.', status: 'locked' },
      { id: 'l-3', sessionCode: 'S03', sessionNumber: 3, title: 'JS Basics 1: Core Foundations', description: 'Variables (let, const), data types, conditionals, loops, and reusable functions.', status: 'locked' },
      { id: 'l-4', sessionCode: 'S04', sessionNumber: 4, title: 'JS Basics 2: Arrays & Objects', description: 'Array methods (.map, .filter, .find), object structuring, and ES module import/export.', status: 'locked' },
      { id: 'l-5', sessionCode: 'S05', sessionNumber: 5, title: 'JS Basics 3: Async JavaScript', description: 'Event loop execution, Promises, async/await, and try/catch error handling.', status: 'locked' },
      { id: 'l-6', sessionCode: 'S06', sessionNumber: 6, title: 'Node.js 1: Runtime & HTTP Server', description: 'V8 engine, Event Loop internals, npm, and building servers with the built-in http module.', status: 'locked' },
      { id: 'l-7', sessionCode: 'S07', sessionNumber: 7, title: 'Node.js 2: In-Memory CRUD', description: 'Handling GET, POST, PUT, DELETE, URL routing, and in-memory state management.', status: 'locked' },
      { id: 'l-8', sessionCode: 'S08', sessionNumber: 8, title: 'Express & DB 1: Express Basics', description: 'Express setup, clean routing, req.params, req.query, req.body, and middleware pipelines.', status: 'locked' },
      { id: 'l-10', sessionCode: 'S10', sessionNumber: 10, title: 'Express & DB 3: Users & Login', description: 'User registration, password hashing (bcrypt), JWT authentication, and protected routes.', status: 'locked' },
      { id: 'l-11', sessionCode: 'S11', sessionNumber: 11, title: 'Express & DB 4: Error Handling & Postman', description: 'Centralized error middleware, input validation, layered architecture (routes/controllers), and Postman testing.', status: 'locked' },
      { id: 'l-12', sessionCode: 'S12', sessionNumber: 12, title: 'Simple Complete App (Capstone)', description: 'End-to-end RESTful backend service integrating Express, persistent DB, auth, and error handling.', status: 'locked' },
      { id: 'l-13', sessionCode: 'S13', sessionNumber: 13, title: 'AI for Backend Engineers', description: 'Prompt engineering for API design, boilerplate generation, debugging, code review, and unit testing with AI.', status: 'locked' },
    ],
  },
  {
    id: 'external',
    index: '02',
    title: 'External Services & Systems',
    nodes: [
      { id: 'e-1', sessionCode: 'S01', sessionNumber: 1, title: 'Client-Server & HTTP Lifecycle', description: 'Request/response headers, status codes, and browser-to-server communication.', status: 'completed' },
      { id: 'e-5', sessionCode: 'S05', sessionNumber: 5, title: 'External Public APIs Integration', description: 'Consuming live third-party REST APIs via fetch/HTTP clients and handling network failures.', status: 'locked' },
      { id: 'e-11', sessionCode: 'S11', sessionNumber: 11, title: 'API Verification & Postman Suites', description: 'Automated endpoint verification, environment variables, and API contract testing.', status: 'locked' },
      { id: 'e-13', sessionCode: 'S13', sessionNumber: 13, title: 'AI-Assisted Testing & Code Review', description: 'Automated unit/integration test generation and static verification workflows.', status: 'locked' },
    ],
  },
  {
    id: 'data',
    index: '03',
    title: 'Data',
    nodes: [
      { id: 'd-4', sessionCode: 'S04', sessionNumber: 4, title: 'Structured Data & Object Modeling', description: 'Transforming, filtering, and normalizing JSON collections in memory.', status: 'locked' },
      { id: 'd-7', sessionCode: 'S07', sessionNumber: 7, title: 'In-Memory State & Data Operations', description: 'Temporary array/object stores and CRUD state mutations.', status: 'locked' },
      { id: 'd-9', sessionCode: 'S09', sessionNumber: 9, title: 'Express & DB 2: Databases & Connecting to DB', description: 'SQL vs. NoSQL comparison, schema modeling, and replacing in-memory arrays with persistent MongoDB/PostgreSQL queries.', status: 'locked' },
      { id: 'd-12', sessionCode: 'S12', sessionNumber: 12, title: 'Capstone Persistent Data Layer', description: 'Production data persistence, relational/document modeling, and query reliability.', status: 'locked' },
    ],
  },
];

export const mockSessions = [
  { id: '1', number: 1, code: 'SESSION 01', root: 'Logic', title: 'Intro & Backend Roadmap', status: 'completed', unlocked: true },
  { id: '2', number: 2, code: 'SESSION 02', root: 'Logic', title: 'Git & GitHub', status: 'locked', unlocked: false },
  { id: '3', number: 3, code: 'SESSION 03', root: 'Logic', title: 'JS Basics 1: Core Foundations', status: 'locked', unlocked: false },
  { id: '4', number: 4, code: 'SESSION 04', root: 'Data', title: 'JS Basics 2: Arrays & Objects', status: 'locked', unlocked: false },
  { id: '5', number: 5, code: 'SESSION 05', root: 'External Services & Systems', title: 'JS Basics 3: Async JavaScript', status: 'locked', unlocked: false },
  { id: '6', number: 6, code: 'SESSION 06', root: 'Logic', title: 'Node.js 1: Runtime & HTTP Server', status: 'locked', unlocked: false },
  { id: '7', number: 7, code: 'SESSION 07', root: 'Logic', title: 'Node.js 2: In-Memory CRUD', status: 'locked', unlocked: false },
  { id: '8', number: 8, code: 'SESSION 08', root: 'Logic', title: 'Express & DB 1: Express Basics', status: 'locked', unlocked: false },
  { id: '9', number: 9, code: 'SESSION 09', root: 'Data', title: 'Express & DB 2: Databases & Connecting to DB', status: 'locked', unlocked: false },
  { id: '10', number: 10, code: 'SESSION 10', root: 'Logic', title: 'Express & DB 3: Users & Login', status: 'locked', unlocked: false },
  { id: '11', number: 11, code: 'SESSION 11', root: 'External Services & Systems', title: 'Express & DB 4: Error Handling & Postman', status: 'locked', unlocked: false },
  { id: '12', number: 12, code: 'SESSION 12', root: 'Logic', title: 'Simple Complete App (Capstone)', status: 'locked', unlocked: false },
  { id: '13', number: 13, code: 'SESSION 13', root: 'External Services & Systems', title: 'AI for Backend Engineers', status: 'locked', unlocked: false },
];

export const mockMaterials = [
  {
    id: 'm-1',
    type: 'PDF',
    filename: '01_Node_Event_Loop_Architecture.pdf',
    size: '2.4 MB',
    approvedBy: 'Approved by Lead',
  },
  {
    id: 'm-2',
    type: 'PPT',
    filename: '02_Express_Middleware_Patterns.pptx',
    size: '5.1 MB',
    approvedBy: 'Approved by Lead',
  },
  {
    id: 'm-3',
    type: 'DOC',
    filename: '03_REST_API_Design_Checklist.docx',
    size: '840 KB',
    approvedBy: 'Approved by Lead',
  },
  {
    id: 'm-4',
    type: 'ZIP',
    filename: '04_Starter_Express_Boilerplate.zip',
    size: '1.2 MB',
    approvedBy: 'Approved by Lead',
  },
];

export const mockInteractiveHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: #0B0D10;
      color: #F3F4F6;
      font-family: 'Inter', system-ui, sans-serif;
      padding: 24px;
      line-height: 1.5;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #232933;
      padding-bottom: 14px;
      margin-bottom: 20px;
    }
    .tag {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      color: #10B981;
      letter-spacing: 0.08em;
    }
    .methods { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    button {
      background: #14181F;
      color: #9CA3AF;
      border: 1px solid #232933;
      padding: 8px 14px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      cursor: pointer;
    }
    button.active {
      background: #E6E6E6;
      color: #0B0D10;
      border-color: #E6E6E6;
      font-weight: 600;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
    }
    .panel {
      background: #14181F;
      border: 1px solid #232933;
      padding: 16px;
    }
    .panel-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: #9CA3AF;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
    }
    .status { color: #10B981; }
    pre {
      font-family: 'JetBrains Mono', monospace;
      font-size: 12px;
      color: #F3F4F6;
      white-space: pre-wrap;
      overflow-x: auto;
    }
  </style>
</head>
<body>
  <div class="header">
    <span class="tag">INTERACTIVE EXPLAINER // EXPRESS REQUEST LIFECYCLE</span>
    <span style="font-size:12px;color:#9CA3AF;">Click an endpoint to inspect handler &amp; response</span>
  </div>
  <div class="methods">
    <button class="active" onclick="selectMethod('GET', this)">GET /api/users</button>
    <button onclick="selectMethod('POST', this)">POST /api/users</button>
    <button onclick="selectMethod('PUT', this)">PUT /api/users/:id</button>
    <button onclick="selectMethod('DELETE', this)">DELETE /api/users/:id</button>
  </div>
  <div class="grid">
    <div class="panel">
      <div class="panel-title"><span>ROUTE HANDLER</span></div>
      <pre id="code"></pre>
    </div>
    <div class="panel">
      <div class="panel-title"><span>SIMULATED RESPONSE</span><span class="status" id="status"></span></div>
      <pre id="res"></pre>
    </div>
  </div>
  <script>
    const DATA = {
      GET: {
        code: "app.get('/api/users', authMiddleware, (req, res) => {\\n  const users = db.users.findAll();\\n  return res.status(200).json({ data: users });\\n});",
        status: "200 OK",
        res: "{\\n  \\"data\\": [\\n    { \\"id\\": 1, \\"name\\": \\"Youssef Hassan\\", \\"role\\": \\"admin\\" },\\n    { \\"id\\": 2, \\"name\\": \\"Salma Adel\\", \\"role\\": \\"team_lead\\" }\\n  ]\\n}"
      },
      POST: {
        code: "app.post('/api/users', validateBody, (req, res) => {\\n  const created = db.users.create(req.body);\\n  return res.status(201).json({ data: created });\\n});",
        status: "201 Created",
        res: "{\\n  \\"data\\": {\\n    \\"id\\": 3,\\n    \\"name\\": \\"Omar Tarek\\",\\n    \\"role\\": \\"member\\"\\n  }\\n}"
      },
      PUT: {
        code: "app.put('/api/users/:id', authMiddleware, (req, res) => {\\n  const updated = db.users.update(req.params.id, req.body);\\n  return res.status(200).json({ data: updated });\\n});",
        status: "200 OK",
        res: "{\\n  \\"data\\": {\\n    \\"id\\": 1,\\n    \\"name\\": \\"Youssef Hassan\\",\\n    \\"role\\": \\"team_lead\\"\\n  }\\n}"
      },
      DELETE: {
        code: "app.delete('/api/users/:id', authMiddleware, (req, res) => {\\n  db.users.remove(req.params.id);\\n  return res.status(204).send();\\n});",
        status: "204 No Content",
        res: "// Empty response body"
      }
    };
    function selectMethod(method, btn) {
      document.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      if (btn) btn.classList.add('active');
      document.getElementById('code').textContent = DATA[method].code;
      document.getElementById('status').textContent = DATA[method].status;
      document.getElementById('res').textContent = DATA[method].res;
    }
    selectMethod('GET', document.querySelector('button.active'));
  </script>
</body>
</html>`;

export const mockAdminScores = [
  { id: '1', name: 'Youssef Hassan', role: 'Admin', attendance: 35, tasks: 45, interactivity: 10 },
  { id: '2', name: 'Salma El-Sayed', role: 'Admin', attendance: 35, tasks: 40, interactivity: 20 },
  { id: '3', name: 'Omar Abdelrahman', role: 'Team Lead', attendance: 30, tasks: 45, interactivity: 10 },
  { id: '4', name: 'Nourhan Tarek', role: 'Team Lead', attendance: 30, tasks: 40, interactivity: 5 },
  { id: '5', name: 'Karim Mansour', role: 'Member', attendance: 30, tasks: 35, interactivity: 10 },
  { id: '6', name: 'Mariam Adel', role: 'Member', attendance: 25, tasks: 40, interactivity: 5 },
  { id: '7', name: 'Ziad Mostafa', role: 'Member', attendance: 20, tasks: 30, interactivity: 10 },
];

export const mockPendingApprovals = [
  {
    id: 'a-1',
    sessionCode: 'S-04',
    filename: 'RESTful_Architecture_Slides.ppt',
    fileType: 'PPT',
    uploader: 'Omar Khaled',
    status: 'pending',
  },
  {
    id: 'a-2',
    sessionCode: 'S-05',
    filename: 'PostgreSQL_Indexing_Lab.pdf',
    fileType: 'PDF',
    uploader: 'Salma Tarek',
    status: 'pending',
  },
  {
    id: 'a-3',
    sessionCode: 'S-06',
    filename: 'Auth_Middleware_Starter.zip',
    fileType: 'ZIP',
    uploader: 'Ziad Mansour',
    status: 'pending',
  },
  {
    id: 'a-4',
    sessionCode: 'S-07',
    filename: 'Swagger_API_Spec.html',
    fileType: 'HTML',
    uploader: 'Nourhan Adel',
    status: 'pending',
  },
];
