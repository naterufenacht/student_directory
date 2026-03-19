<h1>Student Directory API</h1>

<h2>Overview</h2>
<p>
A RESTful API built with Node.js and Express for managing student data.
The project demonstrates a modular backend architecture using controllers,
routes, and middleware, with JWT-based authentication and rate limiting.
</p>

<h2>Tech Stack</h2>
<ul>
  <li>Node.js</li>
  <li>Express</li>
  <li>JavaScript (ES Modules)</li>
</ul>

<h2>Key Features</h2>
<ul>
  <li>Full CRUD operations for student records</li>
  <li>JWT authentication with protected routes</li>
  <li>Custom middleware (authentication & rate limiting)</li>
  <li>Query filtering and sorting</li>
  <li>Structured architecture (controllers, routes, middleware)</li>
</ul>

<h2>Project Structure</h2>
<p>
src/<br>
├── controllers/<br>
├── routes/<br>
├── middleware/<br>
├── data/<br>
└── app.js<br><br>
server.js
</p>

<h2>Getting Started</h2>

<p><strong>Install dependencies:</strong></p>
<p>npm install</p>

<p><strong>Run the server:</strong></p>
<p>node server.js</p>

<h2>API Endpoints</h2>

<p><strong>Students</strong></p>
<ul>
  <li>GET /api/students</li>
  <li>GET /api/students/:id</li>
  <li>POST /api/students</li>
  <li>PUT /api/students/:id</li>
  <li>PATCH /api/students/:id</li>
  <li>DELETE /api/students/:id</li>
</ul>

<p><strong>Authentication</strong></p>
<ul>
  <li>POST /api/auth/login</li>
</ul>

<h2>Future Improvements</h2>
<ul>
  <li>Database integration (MongoDB)</li>
  <li>Input validation middleware</li>
  <li>Centralised error handling</li>
  <li>Role-based access control</li>
</ul>