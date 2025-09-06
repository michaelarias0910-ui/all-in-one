/* ===============================
   analytic.js - Chart.js Analytics
   =============================== */

function renderChart(canvasId, type, data, options = {}) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;

  new Chart(ctx, {
    type,
    data,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      ...options
    }
  });
}

// Example usage for dashboards
function loadDashboardCharts() {
  renderChart("salesChart", "line", {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [{
      label: "Sales",
      data: [1200, 1900, 3000, 2500, 4000],
      backgroundColor: "rgba(255, 61, 0, 0.2)",
      borderColor: "#ff3d00",
      fill: true
    }]
  });

  renderChart("ordersChart", "bar", {
    labels: ["Pending", "Completed", "Cancelled"],
    datasets: [{
      label: "Orders",
      data: [12, 45, 3],
      backgroundColor: ["#ff3d00", "#4caf50", "#9e9e9e"]
    }]
  });
}
