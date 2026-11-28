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
      {
        id: 'n-1',
        sessionCode: 'S01',
        sessionNumber: 1,
        title: 'JS Basics',
        description: 'Closures, async/await, event loop & ES6+ primitives.',
        status: 'completed',
      },
      {
        id: 'n-2',
        sessionCode: 'S02',
        sessionNumber: 2,
        title: 'Node & Express',
        description: 'Middleware pipelines, routing & error handling.',
        status: 'completed',
      },
      {
        id: 'n-3',
        sessionCode: 'S03',
        sessionNumber: 3,
        title: 'Auth',
        description: 'JWT, OAuth2 flows, hashing & RBAC guards.',
        status: 'completed',
      },
      {
        id: 'n-4',
        sessionCode: 'S04',
        sessionNumber: 4,
        title: 'Clean Architecture',
        description: 'Domain-driven design, DI & testable boundaries.',
        status: 'locked',
      },
    ],
  },
  {
    id: 'external',
    index: '02',
    title: 'External Services & Systems',
    nodes: [
      {
        id: 'n-5',
        sessionCode: 'S05',
        sessionNumber: 5,
        title: 'REST APIs',
        description: 'Resource modeling, pagination & status semantics.',
        status: 'completed',
      },
      {
        id: 'n-6',
        sessionCode: 'S06',
        sessionNumber: 6,
        title: 'Redis Caching',
        description: 'Cache-aside patterns, TTLs & invalidation.',
        status: 'locked',
      },
      {
        id: 'n-7',
        sessionCode: 'S07',
        sessionNumber: 7,
        title: 'Queues',
        description: 'Background workers, BullMQ & retry strategies.',
        status: 'locked',
      },
      {
        id: 'n-8',
        sessionCode: 'S08',
        sessionNumber: 8,
        title: 'Docker',
        description: 'Multi-stage builds, compose & container networking.',
        status: 'locked',
      },
    ],
  },
  {
    id: 'data',
    index: '03',
    title: 'Data',
    nodes: [
      {
        id: 'n-9',
        sessionCode: 'S09',
        sessionNumber: 9,
        title: 'SQL',
        description: 'Relational schemas, joins & ACID transactions.',
        status: 'completed',
      },
      {
        id: 'n-10',
        sessionCode: 'S10',
        sessionNumber: 10,
        title: 'MongoDB',
        description: 'Document modeling, Mongoose & schema validation.',
        status: 'completed',
      },
      {
        id: 'n-11',
        sessionCode: 'S11',
        sessionNumber: 11,
        title: 'Indexing',
        description: 'B-Trees, compound indexes & query plans.',
        status: 'locked',
      },
      {
        id: 'n-12',
        sessionCode: 'S12',
        sessionNumber: 12,
        title: 'Aggregation',
        description: 'Pipelines, grouping stages & analytical queries.',
        status: 'locked',
      },
    ],
  },
];

export const mockSessions = [
  {
    id: '1',
    number: 1,
    code: 'SESSION 01',
    root: 'Logic',
    title: 'Core Request Lifecycle & Routing Architecture',
    status: 'completed',
    unlocked: true,
    updatedAt: 'OCT 17',
    materialsCount: 3,
  },
  {
    id: '2',
    number: 2,
    code: 'SESSION 02',
    root: 'Data',
    title: 'Node & Express + REST APIs',
    status: 'completed',
    unlocked: true,
    updatedAt: 'OCT 24',
    materialsCount: 4,
  },
  {
    id: '3',
    number: 3,
    code: 'SESSION 03',
    root: 'External Services & Systems',
    title: 'Webhooks, Message Queues & Third-Party Integrations',
    status: 'in_progress',
    unlocked: true,
    updatedAt: 'OCT 31',
    materialsCount: 2,
  },
  {
    id: '4',
    number: 4,
    code: 'SESSION 04',
    root: 'Logic',
    title: 'Clean Architecture & Dependency Injection',
    status: 'locked',
    unlocked: false,
    lockReason: 'Locked until previous session task is opened by Admin',
  },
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
