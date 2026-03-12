<<<<<<< HEAD
<h1>Student Directory API</h1>

<p>
This project is a simple REST API built with Node.js and Express. It provides a small student directory that can be queried, updated, and managed through standard API endpoints. The project was built to practice backend fundamentals such as routing, validation, filtering, sorting, and consistent API responses.
</p>

<p>
Although the data is stored in memory rather than a database, the structure of the API follows patterns commonly used in real backend services.
</p>

<hr>

<h2>Tech Stack</h2>

<ul>
<li>Node.js</li>
<li>Express.js</li>
<li>dotenv</li>
<li>Thunder Client (for testing API endpoints)</li>
</ul>

<hr>

<h2>Features</h2>

<ul>
<li>Full CRUD functionality for student records</li>
<li>Filtering students using query parameters</li>
<li>Sorting results by username, course, or module</li>
<li>Validation for request data and IDs</li>
<li>Clear and consistent API response format</li>
<li>Health check endpoint to confirm the API is running</li>
</ul>

<hr>

<h2>API Endpoints</h2>

<h3>Health Check</h3>

<pre>
GET /
</pre>

Returns a simple response confirming that the API is running.

<hr>

<h3>Get All Students</h3>

<pre>
GET /api/students
</pre>

Returns a list of all students.

<h4>Filtering</h4>

You can filter students using query parameters.

<pre>
/api/students?username=j
/api/students?course=information
/api/students?module=A001
</pre>

Filters can also be combined.

<pre>
/api/students?course=information&module=A001
</pre>

<h4>Sorting</h4>

Results can be sorted using the <code>sort</code> parameter.

<pre>
/api/students?sort=username
/api/students?sort=course
/api/students?sort=module
</pre>

Sorting can also be combined with filtering.

<hr>

<h3>Get Student by ID</h3>

<pre>
GET /api/students/:id
</pre>

Example:

<pre>
/api/students/3
</pre>

Returns the student with the given ID.

<hr>

<h3>Create a Student</h3>

<pre>
POST /api/students
</pre>

Example request body:

<pre>
{
  "username": "nate",
  "course": "software development",
  "module": "A002"
}
</pre>

Validation ensures required fields are provided and that module codes follow the correct format.

<hr>

<h3>Replace a Student</h3>

<pre>
PUT /api/students/:id
</pre>

Replaces the full student record.

<hr>

<h3>Update a Student</h3>

<pre>
PATCH /api/students/:id
</pre>

Allows partial updates, meaning only the fields provided are changed.

<hr>

<h3>Delete a Student</h3>

<pre>
DELETE /api/students/:id
</pre>

Removes a student from the directory.

<hr>

<h2>Example Response Format</h2>

All endpoints return responses using a consistent structure.

<pre>
{
  "status": "success",
  "message": "Student created successfully",
  "data": {
    "id": 9,
    "username": "nate",
    "course": "software development",
    "module": "A002"
  }
}
</pre>

Error responses follow the same format with a status of <code>error</code>.

<hr>

<h2>Running the Project</h2>

Clone the repository:

<pre>
git clone https://github.com/yourusername/student-directory-api.git
</pre>

Install dependencies:

<pre>
npm install
</pre>

Start the development server:

<pre>
npm run dev
</pre>

The API will run on:

<pre>
http://localhost:3001
</pre>

<hr>

<h2>Testing</h2>

The API was tested using Thunder Client in VS Code.  
Each endpoint was tested individually to confirm that filtering, sorting, validation, and CRUD functionality work as expected.

<hr>

<h2>Future Improvements</h2>

<ul>
<li>Connect the API to a database</li>
<li>Move routes into separate controller files</li>
<li>Add authentication for protected endpoints</li>
<li>Add automated tests</li>
</ul>

<hr>

<h2>Author</h2>

<p>
Nate Rufenacht
</p>
