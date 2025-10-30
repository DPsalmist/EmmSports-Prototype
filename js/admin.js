// admin.js — add/remove products
const KEY_PRODUCTS = "products";

function getProducts() {
  return JSON.parse(localStorage.getItem(KEY_PRODUCTS)) || [];
}
function saveProducts(list) {
  localStorage.setItem(KEY_PRODUCTS, JSON.stringify(list));
}

function renderList() {
  const el = document.getElementById("admin-list");
  const list = getProducts();
  if (list.length === 0) {
    el.innerHTML = "<p>No products yet.</p>";
    return;
  }
  el.innerHTML = `<table class="table">
    <thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th></th></tr></thead>
    <tbody>
      ${list
        .map(
          p => `<tr>
            <td>${p.id}</td><td>${p.name}</td><td>${p.category}</td>
            <td>£${p.price}</td><td>${p.stock}</td>
            <td><button class="btn btn-muted del" data-id="${p.id}">Delete</button></td>
          </tr>`
        )
        .join("")}
    </tbody></table>`;

  el.querySelectorAll(".del").forEach(btn =>
    btn.addEventListener("click", e => {
      const id = Number(e.target.dataset.id);
      if (confirm("Delete product?")) {
        const list = getProducts().filter(p => p.id !== id);
        saveProducts(list);
        renderList();
      }
    })
  ); 
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("admin-add");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(form);
    const list = getProducts();
    const newProd = {
      id: Date.now(),
      name: f.get("name"),
      category: f.get("category"),
      price: Number(f.get("price")),
      stock: Number(f.get("stock")),
      img: "assets/" + (f.get("img") || "jersey.jpg")
    };
    list.push(newProd);
    saveProducts(list);
    renderList();
    form.reset();
    alert("✅ Product added!");
  });

  renderList();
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