const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
};

// گرفتن goalId از URL
const params = new URLSearchParams(window.location.search);
const goalId = params.get("goalId");

if (!goalId) {
  window.location.href = "dashboard.html";
}

// Load Tasks
async function loadTasks() {
  const res = await fetch(`${API}/tasks/${goalId}`, { headers });
  const tasks = await res.json();

  const container = document.getElementById("tasksContainer");
  container.innerHTML = "";

  tasks.forEach((task) => {
    container.innerHTML += `
      <div class="card p-3 mb-2 d-flex flex-row justify-content-between align-items-center">
        <div>
          <input type="checkbox"
            ${task.isCompleted ? "checked" : ""}
            onchange="toggleTask('${task.id}')">
          <span class="${task.isCompleted ? "text-decoration-line-through" : ""}">
            ${task.title}
          </span>
        </div>

        <button class="btn btn-sm btn-outline-danger"
          onclick="deleteTask('${task.id}')">
          Delete
        </button>
      </div>
    `;
  });
}

// Add Task
document.getElementById("taskForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("taskTitle").value;

  await fetch(`${API}/tasks`, {
    method: "POST",
    headers,
    body: JSON.stringify({ title, goalId }),
  });

  document.getElementById("taskForm").reset();
  loadTasks();
});

// Toggle Task
async function toggleTask(id) {
  await fetch(`${API}/tasks/toggle/${id}`, {
    method: "PATCH",
    headers,
  });

  loadTasks();
}

// Delete Task
async function deleteTask(id) {
  await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers,
  });

  loadTasks();
}

function goBack() {
  window.location.href = "dashboard.html";
}

loadTasks();
