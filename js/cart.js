// cart.js — add/update/delete with form demo
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}
function removeItem(id) {
  let cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}
function updateQty(id, qty) {
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  if (item) item.qty = Math.max(1, qty);
  saveCart(cart);
  renderCart();
}
function clearCart() {
  localStorage.removeItem("cart");
  renderCart();
}

function renderCart() {
  const root = document.getElementById("cart-root");
  const cart = getCart();

  if (cart.length === 0) {
    root.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  let total = 0;
  let html = `<table class="table">
    <thead>
      <tr><th>Image</th><th>Product</th><th>Qty</th><th>Price</th><th>Total</th><th></th></tr>
    </thead><tbody>`;

  cart.forEach(item => {
    const lineTotal = item.price * item.qty;
    total += lineTotal;
    html += `
      <tr>
        <td><img src="${item.img}" alt="${item.name}" style="width:60px;height:60px;border-radius:8px"></td>
        <td>${item.name}</td>
        <td><input type="number" min="1" value="${item.qty}" data-id="${item.id}" class="qty-input"></td>
        <td>£${item.price}</td>
        <td>£${lineTotal}</td>
        <td><button class="btn btn-muted del" data-id="${item.id}">X</button></td>
      </tr>`;
  });

  html += `</tbody></table>
    <h4>Total: £${total}</h4>
    <button id="clearCart" class="btn btn-muted">Clear Cart</button>`;

  root.innerHTML = html;

  // attach events
  root.querySelectorAll(".qty-input").forEach(inp =>
    inp.addEventListener("change", e =>
      updateQty(Number(e.target.dataset.id), Number(e.target.value))
    )
  );
  root.querySelectorAll(".del").forEach(btn =>
    btn.addEventListener("click", e =>
      removeItem(Number(e.target.dataset.id))
    )
  );
  document.getElementById("clearCart").onclick = clearCart;
}

// simple checkout form demo
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  const form = document.getElementById("checkoutForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert("✅ Order placed (demo only). Cart cleared.");
    clearCart();
    form.reset();
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  }
});