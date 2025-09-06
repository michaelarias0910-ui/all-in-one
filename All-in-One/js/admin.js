/* ===============================
   admin.js - Admin Panel Logic
   =============================== */

// Approve User
function approveUser(userId) {
  let users = getUsers();
  const user = users.find(u => u.id === userId);
  if (user) {
    user.status = "active";
    saveUsers(users);
    alert(`${user.name} has been approved!`);
    location.reload();
  }
}

// Reject User
function rejectUser(userId) {
  let users = getUsers();
  const user = users.find(u => u.id === userId);
  if (user) {
    user.status = "rejected";
    saveUsers(users);
    alert(`${user.name} has been rejected.`);
    location.reload();
  }
}

// Respond to Feedback
function respondFeedback(feedbackId, response) {
  console.log(`Responding to feedback ${feedbackId}: ${response}`);
  alert("Response sent successfully.");
}

// View Logs
async function loadLogs() {
  const res = await fetch("../../data/logs.json");
  const logs = await res.json();

  const container = document.getElementById("logs-container");
  if (!container) return;

  container.innerHTML = logs.map(
    log => `<li>[${log.timestamp}] User ${log.user_id} - ${log.action}</li>`
  ).join("");
}
