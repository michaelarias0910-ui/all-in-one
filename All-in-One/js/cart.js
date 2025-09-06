/* ===============================
   cart.js - Shopping Cart Logic
   =============================== */

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
  let cart = getCart();
  const item = cart.find(p => p.productId === productId);
  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }
  saveCart(cart);
  alert("Added to cart!");
}

function removeFromCart(productId) {
  let cart = getCart().filter(p => p.productId !== productId);
  saveCart(cart);
  alert("Removed from cart!");
  location.reload();
}

function clearCart() {
  localStorage.removeItem("cart");
  alert("Cart cleared!");
  location.reload();
}
