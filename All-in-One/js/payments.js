/* ===============================
   payments.js - Payment Handling
   =============================== */

function processPayment(method, totalAmount) {
  switch (method) {
    case "GCash":
      alert(`Processing GCash payment of ₱${totalAmount}...`);
      break;
    case "PayPal":
      alert(`Redirecting to PayPal for $${totalAmount}...`);
      break;
    case "Maya":
      alert(`Processing Maya payment of ₱${totalAmount}...`);
      break;
    case "COD":
      alert(`Cash on Delivery selected. Pay ₱${totalAmount} upon delivery.`);
      break;
    default:
      alert("Invalid payment method.");
  }
}
