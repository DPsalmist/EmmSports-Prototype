// app1.js — Dynamically display products and enable Add to Cart

// Product data
const products = [
  { id: 1, name: "Soccer Jersey", category: "Clothes", price: 35, img: "./assets/jersey.jpg" },
  { id: 2, name: "Tennis Racket", category: "Accessories", price: 70, img: "./assets/racket.jpg" },
  { id: 3, name: "Goalkeeper Gloves", category: "Accessories", price: 25, img: "./assets/gloves.jpg" },
  { id: 4, name: "Running Shoes", category: "Shoes", price: 60, img: "./assets/shoes.jpg" },
  { id: 5, name: "Football", category: "Accessories", price: 30, img: "./assets/football.jpeg" },
  { id: 6, name: "Water Bottle", category: "Accessories", price: 10, img: "./assets/bottle.webp" },
  { id: 7, name: "Sports Shirt", category: "Clothes", price: 20, img: "./assets/shirt.jpeg" },
  { id: 8, name: "Extra Shoes", category: "Shoes", price: 55, img: "./assets/shoes2.jpeg" }
];

// Render product cards
const listing = document.getElementById("listing");

function renderProducts() {
  listing.innerHTML = "";
  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="meta">
        <div class="title">${p.name}</div>
        <div class="price">£${p.price}</div>
        <button class="btn" data-id="${p.id}">Add to Cart</button>
      </div>
    `;
    listing.appendChild(card);
  });
}

// Cart functions
function addToCart(id) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = products.find(p => p.id === id);
  const exists = cart.find(item => item.id === id);

  if (exists) {
    exists.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// Event delegation
listing.addEventListener("click", e => {
  if (e.target.classList.contains("btn")) {
    const id = parseInt(e.target.dataset.id);
    addToCart(id);
  }
});

// Initial render
renderProducts();

// Hamburger toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  }
});