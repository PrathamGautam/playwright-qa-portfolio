const products = [
  { id: "mug", name: "The Sunday Mug", category: "KITCHEN · STONEWARE", price: 28, icon: "☕", color: "clay", note: "Slow mornings, made better." },
  { id: "tote", name: "Market Day Tote", category: "CARRY · ORGANIC COTTON", price: 34, icon: "▱", color: "sage", note: "Room for the unexpected." },
  { id: "bottle", name: "Trail Bottle", category: "OUTDOORS · RECYCLED STEEL", price: 42, icon: "♧", color: "blue", note: "A little further, every day." },
  { id: "notebook", name: "Field Notes No. 04", category: "PAPER · RECYCLED STOCK", price: 18, icon: "▤", color: "butter", note: "For ideas on the go." },
  { id: "candle", name: "After Hours Candle", category: "HOME · SOY WAX", price: 36, icon: "♨", color: "rose", note: "A softer kind of evening." },
  { id: "socks", name: "Sunday Socks", category: "WEAR · ORGANIC COTTON", price: 16, icon: "◡", color: "lavender", note: "The long way home, always." }
];

const state = { cart: new Map(), query: "", sort: "featured" };
const grid = document.querySelector(".product-grid");
const cartDialog = document.querySelector(".cart-dialog");
const formatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function renderProducts() {
  const matching = products.filter((product) =>
    `${product.name} ${product.category} ${product.note}`.toLowerCase().includes(state.query)
  );
  const sorted = [...matching];
  if (state.sort === "price-low") sorted.sort((a, b) => a.price - b.price);
  if (state.sort === "price-high") sorted.sort((a, b) => b.price - a.price);
  if (state.sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));

  grid.innerHTML = sorted.map((product, index) => `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-art ${product.color}">
        <span class="product-number">0${products.indexOf(product) + 1}</span>
        <span class="product-icon" aria-hidden="true">${product.icon}</span>
        <span class="product-tag">${index === 0 && !state.query ? "FIELD FAVORITE" : "MADE TO LAST"}</span>
      </div>
      <div class="product-info">
        <div><p class="product-category">${product.category}</p><h3>${product.name}</h3></div>
        <span class="product-price">${formatter.format(product.price)}</span>
      </div>
      <p class="product-note">${product.note}</p>
      <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to bag">
        Add to bag <span aria-hidden="true">+</span>
      </button>
    </article>
  `).join("");
  document.querySelector(".results-count").textContent = `${sorted.length} ${sorted.length === 1 ? "good thing" : "good things"}`;
  document.querySelector(".no-results").hidden = sorted.length !== 0;
  grid.hidden = sorted.length === 0;
}

function renderCart() {
  const items = [...state.cart.entries()];
  const quantity = items.reduce((sum, [, count]) => sum + count, 0);
  const subtotal = items.reduce((sum, [id, count]) => sum + products.find((product) => product.id === id).price * count, 0);
  document.querySelector(".cart-count").textContent = quantity;
  document.querySelector(".dialog-count").textContent = quantity ? `(${quantity})` : "";
  document.querySelector(".cart-total").textContent = formatter.format(subtotal);
  document.querySelector(".empty-cart").hidden = quantity > 0;
  document.querySelector(".cart-summary").hidden = quantity === 0;
  document.querySelector(".cart-items").innerHTML = items.map(([id, count]) => {
    const product = products.find((item) => item.id === id);
    return `<article class="cart-item">
      <span class="cart-item-icon ${product.color}" aria-hidden="true">${product.icon}</span>
      <div><strong>${product.name}</strong><span>${formatter.format(product.price)} · Qty ${count}</span></div>
      <button type="button" class="remove-item" data-remove="${id}" aria-label="Remove ${product.name} from bag">×</button>
    </article>`;
  }).join("");
}

document.querySelector("#product-search").addEventListener("input", (event) => {
  state.query = event.target.value.trim().toLowerCase();
  renderProducts();
});
document.querySelector("#sort-products").addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = button.dataset.add;
  state.cart.set(id, (state.cart.get(id) ?? 0) + 1);
  renderCart();
  button.innerHTML = "Added <span aria-hidden=\"true\">✓</span>";
  button.classList.add("is-added");
  window.setTimeout(() => {
    if (button.isConnected) {
      button.innerHTML = "Add to bag <span aria-hidden=\"true\">+</span>";
      button.classList.remove("is-added");
    }
  }, 1100);
});
document.querySelector(".cart-items").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  state.cart.delete(button.dataset.remove);
  renderCart();
});
document.querySelector(".cart-button").addEventListener("click", () => cartDialog.showModal());
document.querySelector(".close-cart").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});
document.querySelector(".checkout-button").addEventListener("click", () => {
  cartDialog.close();
  document.querySelector("main").hidden = true;
  document.querySelector(".site-footer").hidden = true;
  document.querySelector(".site-header").hidden = true;
  document.querySelector(".checkout-view").hidden = false;
  document.querySelector("#customer-name").focus();
});
document.querySelector(".back-link").addEventListener("click", () => {
  document.querySelector(".checkout-view").hidden = true;
  document.querySelector("main").hidden = false;
  document.querySelector(".site-footer").hidden = false;
  document.querySelector(".site-header").hidden = false;
});
document.querySelector(".checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const orderNumber = `FW-${Math.floor(100000 + Math.random() * 900000)}`;
  document.querySelector(".checkout-view").hidden = true;
  document.querySelector(".order-number").textContent = orderNumber;
  document.querySelector(".order-success").hidden = false;
  state.cart.clear();
  renderCart();
});
document.querySelector(".continue-shopping").addEventListener("click", () => {
  document.querySelector(".order-success").hidden = true;
  document.querySelector("main").hidden = false;
  document.querySelector(".site-footer").hidden = false;
  document.querySelector(".site-header").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderProducts();
renderCart();
