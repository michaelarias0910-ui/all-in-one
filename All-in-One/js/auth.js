/* ===============================
   auth.js - Authentication System
   =============================== */

// Load users from JSON (mock DB)
async function loadUsers() {
  const res = await fetch("../../data/user.json");
  return await res.json();
}

// Save users (mock localStorage persistence)
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Login
async function login(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = getUsers();
  if (users.length === 0) users = await loadUsers();

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    alert(`Welcome ${user.name}!`);
    window.location.href = getDashboardRedirect(user.role);
  } else {
    alert("Invalid login credentials.");
  }
}

// Register
async function register(event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  let users = getUsers();
  if (users.length === 0) users = await loadUsers();

  if (users.find(u => u.email === email)) {
    alert("Email already registered.");
    return;
  }

  const newUser = {
    id: users.length + 1,
    role,
    name,
    email,
    password,
    status: role === "business" || role === "rider" ? "pending" : "active",
    created_at: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);

  alert("Registration successful! Awaiting approval if Business or Rider.");
  window.location.href = "login.html";
}

// Forgot Password
function forgotPassword(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  alert(`Password reset link has been sent to ${email}`);
}

// Reset Password
function resetPassword(event) {
  event.preventDefault();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirm-password").value;

  if (password !== confirm) {
    alert("Passwords do not match.");
    return;
  }

  alert("Password has been reset. Please login.");
  window.location.href = "login.html";
}

// Logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "../../pages/auth/login.html";
}

// Redirect by role
function getDashboardRedirect(role) {
  switch (role) {
    case "admin": return "../../pages/admin/dashboard.html";
    case "business": return "../../pages/business/dashboard.html";
    case "customer": return "../../pages/customer/dashboard.html";
    case "rider": return "../../pages/rider/dashboard.html";
    case "investor": return "../../pages/investor/dashboard.html";
    default: return "../../index.html";
  }
}
