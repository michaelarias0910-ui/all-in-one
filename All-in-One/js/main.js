/* ===============================
   main.js - Global Includes + UI
   =============================== */

// Helper to load components
async function includeHTML(id, file) {
  try {
    const res = await fetch(file);
    const text = await res.text();
    document.getElementById(id).innerHTML = text;
  } catch (err) {
    console.error(`Error loading ${file}:`, err);
  }
}

// Inject header, footer, sidebar
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("header")) {
    includeHTML("header", "../../components/header.html");
  }
  if (document.getElementById("footer")) {
    includeHTML("footer", "../../components/footer.html");
  }
  if (document.getElementById("sidebar")) {
    // Detect role and load respective sidebar
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (user) {
      includeHTML("sidebar", `../../components/sidebar-${user.role}.html`);
    }
  }
});
