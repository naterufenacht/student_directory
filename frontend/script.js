const API_URL = "/api/students";

// =========================
// FETCH + DISPLAY
// =========================
const fetchStudents = async () => {
  const res = await fetch(API_URL);
  const data = await res.json();
  displayStudents(data.data);
};

const displayStudents = (students) => {
  const list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach((student) => {
    const div = document.createElement("div");
    div.classList.add("student-card");

    div.innerHTML = `
      <p><strong>${student.username}</strong></p>
      <p>${student.course}</p>
      <p>${student.module}</p>

      <div class="actions">
        <button onclick="fillUpdate('${student._id}', '${student.username}', '${student.course}', '${student.module}')">
          Edit
        </button>
        <button class="delete-btn" onclick="deleteStudent('${student._id}')">
          Delete
        </button>
      </div>
    `;

    list.appendChild(div);
  });
};

// =========================
// ADD
// =========================
document.getElementById("addBtn").addEventListener("click", async () => {
  const username = document.getElementById("username").value;
  const course = document.getElementById("course").value;
  const module = document.getElementById("module").value;

  if (!username || !course || !module) {
    alert("Fill all fields");
    return;
  }

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, course, module }),
  });

  document.getElementById("username").value = "";
  document.getElementById("course").value = "";
  document.getElementById("module").value = "";

  fetchStudents();
});

// =========================
// FILL UPDATE FORM
// =========================
const fillUpdate = (id, username, course, module) => {
  document.getElementById("updateId").value = id;
  document.getElementById("updateUsername").value = username;
  document.getElementById("updateCourse").value = course;
  document.getElementById("updateModule").value = module;
};

// =========================
// UPDATE (PATCH)
// =========================
document.getElementById("updateBtn").addEventListener("click", async () => {
  const id = document.getElementById("updateId").value;

  const updatedData = {
    username: document.getElementById("updateUsername").value,
    course: document.getElementById("updateCourse").value,
    module: document.getElementById("updateModule").value,
  };

  await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updatedData),
  });

  fetchStudents();
});

// =========================
// DELETE
// =========================
const deleteStudent = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  fetchStudents();
};

// =========================
// INIT
// =========================
fetchStudents();