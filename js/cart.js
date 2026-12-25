let cart = {};
try { cart = JSON.parse(localStorage.getItem("cart")) || {}; } catch {}

function save() {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {}
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  document.getElementById("cart-count").textContent = count;
}

export function changeQty(id, step) {
  cart[id] = (cart[id] || 0) + step;
  if (cart[id] <= 0) delete cart[id];
  save();
}

export const getCart = () => cart;
export const initCart = save;
