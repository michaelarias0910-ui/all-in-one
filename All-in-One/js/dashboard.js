/* ===============================
   dashboard.js - Dashboard Cards
   =============================== */

function loadSummaryCards(role) {
  const container = document.getElementById("summary-cards");
  if (!container) return;

  let cards = [];
  switch (role) {
    case "admin":
      cards = [
        { title: "Total Users", value: 120 },
        { title: "Active Businesses", value: 30 },
        { title: "Pending Approvals", value: 8 }
      ];
      break;
    case "business":
      cards = [
        { title: "Sales", value: "₱15,000" },
        { title: "Orders", value: 120 },
        { title: "Products", value: 45 }
      ];
      break;
    case "customer":
      cards = [
        { title: "Orders Placed", value: 12 },
        { title: "Wishlist Items", value: 7 }
      ];
      break;
    case "rider":
      cards = [
        { title: "Deliveries Completed", value: 65 },
        { title: "Earnings", value: "₱5,300" }
      ];
      break;
    case "investor":
      cards = [
        { title: "Investments", value: "₱100,000" },
        { title: "Businesses Viewed", value: 20 }
      ];
      break;
  }

  container.innerHTML = cards.map(
    c => `
      <div class="card">
        <h3>${c.title}</h3>
        <p class="value">${c.value}</p>
      </div>
    `
  ).join("");
}
