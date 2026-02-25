const token = localStorage.getItem("token");
let goalsChart;
if (!token) {
  window.location.href = "login.html";
}

const headers = {
  "Content-Type": "application/json",
  Authorization: `Bearer ${token}`,
};

// Load Goals
async function loadGoals() {
  try {
    const res = await fetch(`${API}/goals`, { headers });
    const goals = await res.json();

    const container = document.getElementById("goalsContainer");
    container.innerHTML = "";

    // اگر Goal نداشت
    if (goals.length === 0) {
      container.innerHTML = `
        <div class="alert alert-info">
          No goals yet. Create your first goal 🚀
        </div>
      `;
    }

    // ساخت کارت‌های Goal
    goals.forEach((goal) => {
      container.innerHTML += `
        <div class="card mb-3 p-3">
          <h5>${goal.title}</h5>
          <p>Deadline: ${goal.deadline ? goal.deadline.split("T")[0] : "No deadline"}</p>

          <div class="progress mb-2">
            <div class="progress-bar ${goal.progress == 100 ? "bg-success" : ""}"
              style="width: ${goal.progress}%;">
              ${goal.progress}%
            </div>
          </div>

          <button class="btn btn-sm btn-outline-primary"
            onclick="viewTasks('${goal.id}')">
            View Tasks
          </button>

          <button class="btn btn-sm btn-outline-danger"
            onclick="deleteGoal('${goal.id}')">
            Delete
          </button>
        </div>
      `;
    });

    const labels = goals.map((g) => g.title);
    const progressData = goals.map((g) => g.progress);

    if (goalsChart) {
      goalsChart.destroy();
    }

    const ctx = document.getElementById("goalsChart").getContext("2d");

    goalsChart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [
          {
            label: "Progress %",
            data: progressData,
            borderWidth: 1,
          },
        ],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error loading goals:", error);
  }
}

// Create Goal
document.getElementById("goalForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const deadline = document.getElementById("deadline").value;

  await fetch(`${API}/goals`, {
    method: "POST",
    headers,
    body: JSON.stringify({ title, deadline }),
  });

  document.getElementById("goalForm").reset();
  loadGoals();
});

// Delete Goal
async function deleteGoal(id) {
  await fetch(`${API}/goals/${id}`, {
    method: "DELETE",
    headers,
  });

  loadGoals();
}

// View Tasks (موقتاً فقط alert)
function viewTasks(goalId) {
  window.location.href = `tasks.html?goalId=${goalId}`;
}

// Logout
function logout() {
  localStorage.removeItem("token");
  window.location.href = "login.html";
}

async function loadProfile() {
  const res = await fetch(`${API}/users/me`, { headers });
  const user = await res.json();

  document.getElementById("streakCount").innerText = user.streak + " Days";
}

loadGoals();
loadProfile();
