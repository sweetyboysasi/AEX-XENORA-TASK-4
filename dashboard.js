const $ = (id) => document.getElementById(id);

// Load tasks (saved in localStorage so status changes stay)
let tasks = JSON.parse(localStorage.getItem("tasksV2")) || defaultTasks;

// Who is logged in?
const user = JSON.parse(sessionStorage.getItem("user"));
const pageRole = document.body.dataset.role;

// Not logged in, or wrong page for this role -> back to login
if (!user || user.role !== pageRole) {
  window.location.href = "index.html";
} else {
  $("who").textContent = user.name + " (" + user.role + ")";
  render();
}

// Logout
$("logoutBtn").addEventListener("click", function () {
  sessionStorage.removeItem("user");
  window.location.href = "index.html";
});

// Student sees own tasks, Mentor sees all
function visibleTasks() {
  if (user.role === "Mentor") return tasks;
  return tasks.filter(t => t.owner === user.email);
}

function ownerName(email) {
  const u = users.find(x => x.email === email);
  return u ? u.name : email;
}

function render() {
  const list = visibleTasks();

  // Summary counters (calculated from the array)
  $("cTotal").textContent = list.length;
  $("cDone").textContent  = list.filter(t => t.status === "Completed").length;
  $("cPend").textContent  = list.filter(t => t.status === "Pending").length;

  if (list.length === 0) {
    $("taskGrid").innerHTML = '<div class="empty">No tasks yet.</div>';
    return;
  }

  // Task cards
  $("taskGrid").innerHTML = list.map(t => `
    <div class="card ${statusClass[t.status]}">
      <span class="badge">${t.status}</span>
      <h3>${t.title}</h3>
      <p>${t.description}</p>
      <small>Due: ${t.due}</small>
      ${user.role === "Mentor" ? `<small class="owner">Student: ${ownerName(t.owner)}</small>` : ""}
      <select onchange="changeStatus(${t.id}, this.value)">
        <option ${t.status === "Pending" ? "selected" : ""}>Pending</option>
        <option ${t.status === "In Progress" ? "selected" : ""}>In Progress</option>
        <option ${t.status === "Completed" ? "selected" : ""}>Completed</option>
      </select>
    </div>
  `).join("");
}

// Change status from the dropdown
function changeStatus(id, newStatus) {
  tasks.find(t => t.id === id).status = newStatus;
  localStorage.setItem("tasksV2", JSON.stringify(tasks));
  render(); // card color, badge and counters update together
}