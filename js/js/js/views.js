import { products } from "./products.js";
import { getCart } from "./cart.js";

const rupee = n => "₹" + n.toLocaleString("en-IN");

export const card = p => `
  <div class="card">
    <a href="#/product/${p.id}">
      <div class="pic">${p.icon}</div>
      <h3>${p.name}</h3>
      <p class="tag">${p.cat}</p>
      <p class="rating">⭐ ${p.rating}</p>
      <p class="price">${rupee(p.price)}</p>
    </a>
    <button class="btn" data-add="${p.id}">Add to Cart</button>
  </div>`;

export const home = () => `
  <section class="hero">
    <h1>Shop Smart, Live Better</h1>
    <p>Quality products at friendly prices</p>
    <a href="#/products" class="btn">Shop Now</a>
  </section>
  <div class="features">
    <div class="card">🚚<p>Fast Delivery</p></div>
    <div class="card">🔒<p>Secure Shopping</p></div>
    <div class="card">↩️<p>Easy Returns</p></div>
  </div>`;

export const shop = () => `
  <h1>Products</h1>
  <div class="toolbar">
    <input id="search" class="search" placeholder="Search...">
    <select id="sort" class="sort">
      <option value="">Sort</option>
      <option value="low">Price: Low</option>
      <option value="high">Price: High</option>
    </select>
  </div>
  <div class="chips">
    ${["All", "Electronics", "Fashion", "Home"].map((c, i) =>
      `<button class="chip ${i ? "" : "active"}" data-cat="${c}">${c}</button>`).join("")}
  </div>
  <div id="grid" class="grid"></div>`;

export const detail = id => {
  const p = products.find(x => x.id === id);
  if (!p) return notFound();
  return `<div class="detail">${card(p)}<p>${p.desc}</p>
    <a href="#/products" class="btn">← Back</a></div>`;
};

export const cartView = () => {
  const items = Object.entries(getCart())
    .map(([id, qty]) => ({ ...products.find(p => p.id === Number(id)), qty }));
  if (!items.length) return `<h1>Your cart is empty 🛒</h1><a href="#/products" class="btn">Shop Now</a>`;
  const total = items.reduce((s, p) => s + p.price * p.qty, 0);
  return `<h1>Your Cart</h1>
    ${items.map(p => `
      <div class="row">
        <span>${p.icon} ${p.name}<br>${rupee(p.price * p.qty)}</span>
        <span class="qty">
          <button data-qty="${p.id}" data-step="-1">−</button>
          ${p.qty}
          <button data-qty="${p.id}" data-step="1">+</button>
        </span>
      </div>`).join("")}
    <p class="summary">Total: ${rupee(total)}</p>`;
};

export const notFound = () => `<h1>Page not found 😕</h1><a href="#/" class="btn">Go Home</a>`;
