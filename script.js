/* =========================================================
   SMART WALLET SHOP  -  knapsack-powered shopping
   ---------------------------------------------------------
   knapsack capacity = money left in the wallet
   item weight       = product price   (use whole numbers)
   item value        = how useful / important the product is
   ========================================================= */

/* ---------- 1. PRODUCTS (edit names, prices, values, images here) ---------- */
const CURRENCY = "EGP";

const products = [
  { id: 1, name: "Charles and Keith sholder bag pink",category: "bags", price: 500, value: 8, image: "images/bags/charles.jpeg" },
  { id: 2, name: "Polene Cyme Brown",category: "bags", price: 1200,  value: 7, image: "images/bags/cymeBrown.jpeg" },
  { id: 3, name: "Polene numéro mini beige",category: "bags", price: 900,  value: 3, image: "images/bags/polene1.jpeg" },
  { id: 4, name: "Jacquemus crossbody black",category: "bags", price: 750,  value: 3, image: "images/bags/Jacquemus2.jpeg" },
  { id: 5, name: "Polene Cyme Beige",category: "bags", price: 1000,  value: 6, image: "images/bags/cymeBeige.jpeg" },
  { id: 6, name: "Miu miu plum",category: "bags", price: 800,  value: 3, image: "images/bags/miumiu1.jpeg" },
  { id: 7, name: "Polene",category: "bags", price: 900,  value: 3, image: "images/bags/polene2.jpeg" },
  { id: 8, name: "Jacquemus crossbody brown",category: "bags", price: 750,  value: 3, image: "images/bags/Jacquemus1.jpeg" },
  { id: 9, name: "Longshamp large off white",category: "bags", price: 650,  value: 3, image: "images/bags/longshamp.jpeg" },
  { id: 10, name: "Coach shoulder bag brown",category: "bags", price: 700,  value: 3, image: "images/bags/coach1.jpeg" },
  


  { id: 11, name: "Pink flat shoes",category: "shoes", price: 700, value: 9, image: "images/shoes/flat2.jpeg" },
  { id: 12, name: "Zara brown suede flat shoes",category: "shoes", price: 650,  value: 4, image: "images/shoes/heels1.jpeg" },
  { id: 13, name: "Ming brown satin kitten heels",category: "shoes", price: 850, value: 7, image: "images/shoes/heels2.jpeg" },
  { id: 14, name: "Pink Coach kitten heels",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels3.jpeg" },
  { id: 15, name: "Puma light blue sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/puma1.jpeg" },
  { id: 16, name: "Addidas spezial navy blue",category: "shoes", price: 650,  value: 5, image: "images/shoes/samba2.jpeg" },
  { id: 17, name: "Addidas gazelle baby pink special",category: "shoes", price: 700,  value: 5, image: "images/shoes/samba1.jpeg" },
  { id: 18, name: "Saint Lauren classic heels black",category: "shoes", price: 899,  value: 5, image: "images/shoes/heels5.jpeg" },
  { id: 19, name: "Ming verne heels cherry red",category: "shoes", price: 950,  value: 5, image: "images/shoes/heels6.jpeg" },
  { id: 20, name: "Chanel classic flat shoes brown",category: "shoes", price: 750,  value: 5, image: "images/shoes/flat5.jpeg" },
  { id: 21, name: "Suede flat shoes beige",category: "shoes", price: 850,  value: 5, image: "images/shoes/flat6.jpeg" },
  { id: 22, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/flat7.jpeg" },
  { id: 23, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels7.jpeg" },
  { id: 24, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels9.jpeg" },
  { id: 25, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels10.jpeg" },
  { id: 26, name: "Puma browrs",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels14.jpeg" },
  { id: 27, name: "Puma  sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels12.jpeg" },
  { id: 28, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels13.jpeg" },
  { id: 29, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/heels15.jpeg" },
  { id: 39, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/puma3.jpeg" },
  { id: 31, name: "Puma brown sneakers",category: "shoes", price: 750,  value: 5, image: "images/shoes/samba4.jpeg" },
  
  
  { id: 23, name: "Short Trench coat beige",category: "tops", price: 1750,  value: 5, image: "images/tops/coat7.jpeg" },
  { id: 24, name: "Knitted sweter grey",category: "tops", price: 950,  value: 5, image: "images/tops/sweater3.jpeg" },
  { id: 25, name: "Knitted buttons cardigan",category: "tops", price: 899,  value: 5, image: "images/tops/sweater2.jpeg" },
  { id: 26, name: "Short leather jacket burgandy",category: "tops", price: 2000,  value: 5, image: "images/tops/coat9.jpeg" },
  { id: 27, name: "Short wool jacket checkered",category: "tops", price: 1550,  value: 5, image: "images/tops/coat3.jpeg" },
  { id: 28, name: "Puma jacket multicolor",category: "tops", price: 1300,  value: 5, image: "images/tops/sweater5.jpeg" },
  { id: 29, name: "Henley top baby pink",category: "tops", price: 790,  value: 5, image: "images/tops/sweater6.jpeg" },
  { id: 30, name: "Stripes shirt light blue",category: "tops", price: 550,  value: 5, image: "images/tops/shirt1.jpeg" },
  { id: 31, name: "Zip up jacket baby blue",category: "tops", price: 690,  value: 5, image: "images/tops/sweater.jpeg" },
  { id: 32, name: "Linen blouse offwhite",category: "tops", price: 700,  value: 5, image: "images/tops/blouse1.jpeg" },
  { id: 33, name: "Short wool jacket warm grey",category: "tops", price: 1550,  value: 5, image: "images/tops/coat12.jpeg" },
  { id: 34, name: "Off shoulder sweater grey",category: "tops", price: 650,  value: 5, image: "images/tops/sweater7.jpeg" },
  { id: 35, name: "Bella shirt grey",category: "tops", price: 480,  value: 5, image: "images/tops/shirt2.jpeg" }, 


  { id: 45, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-w2.jpeg" },
  { id: 38, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-checkered.jpeg" }, 
  { id: 37, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-b2.jpeg" }, 
  { id: 39, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-checkered2.jpeg" }, 
  { id: 40, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-checkered3.jpeg" }, 
  { id: 41, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-checkered4.jpeg" },
  { id: 42, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-n.jpeg" },
  { id: 43, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-g.jpeg" },
  { id: 44, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-p.jpeg" },
  { id: 45, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-w.jpeg" },
  { id: 36, name: "Bella shirt grey",category: "scarves", price: 480,  value: 5, image: "images/scarves/scarf-b.jpeg" },

];

const CATEGORIES = [
  { key: "all",   label: "All" },
  { key: "shoes", label: "Shoes" },
  { key: "bags",  label: "Bags" },
  { key: "tops",  label: "Tops" },
  {key: "scarves", label: "Scarves"}
];

/* ---------- 2. STATE ---------- */
let wallet = 0;          // money the user started with
let cartIds = [];        // ids of products in the cart
let suggestedIds = [];   // ids of the current best combination (from knapsack)
let notice = "";         // warning message shown in the suggestions panel
let currentCategory = "all";   // which "page" is showing
let cartOpen = false;          // is the cart drawer open

/* ---------- 3. KNAPSACK (0/1, dynamic programming) ---------- */
function knapsack(items, budget) {
  const n = items.length;
  const dp = Array.from({ length: n + 1 }, () => new Int32Array(budget + 1));

  for (let i = 1; i <= n; i++) {
    const { price, value } = items[i - 1];
    for (let b = 0; b <= budget; b++) {
      dp[i][b] = dp[i - 1][b];                                   // skip the item
      if (price <= b) {
        dp[i][b] = Math.max(dp[i][b], dp[i - 1][b - price] + value); // take the item
      }
    }
  }

  // backtrack to find which items were chosen
  const chosen = [];
  let b = budget;
  for (let i = n; i > 0; i--) {
    if (dp[i][b] !== dp[i - 1][b]) {
      chosen.push(items[i - 1]);
      b -= items[i - 1].price;
    }
  }
  return { totalValue: dp[n][budget], chosen: chosen.reverse() };
}

/* ---------- 4. HELPERS ---------- */
const $ = (id) => document.getElementById(id);
const money = (n) => `${n} ${CURRENCY}`;
const getProduct = (id) => products.find((p) => p.id === id);
const cartItems = () => cartIds.map(getProduct).filter(Boolean);
const spent = () => cartItems().reduce((sum, p) => sum + p.price, 0);
const remaining = () => wallet - spent();

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ---------- CATEGORY PAGES ---------- */
function readCategoryFromHash() {
  const key = location.hash.replace("#", "");
  currentCategory = CATEGORIES.some((c) => c.key === key) ? key : "all";
}

function renderTabs() {
  $("tabs").innerHTML = CATEGORIES.map((c) => {
    const count = c.key === "all"
      ? products.length
      : products.filter((p) => p.category === c.key).length;
    const active = c.key === currentCategory ? " active" : "";
    return `<button class="tab${active}" data-cat="${c.key}">${c.label}<span class="count">${count}</span></button>`;
  }).join("");
}

/* ---------- CART DRAWER ---------- */
function syncCart() {
  $("cart-drawer").classList.toggle("open", cartOpen);
  $("cart-drawer").setAttribute("aria-hidden", String(!cartOpen));
  $("cart-overlay").classList.toggle("hidden", !cartOpen);
}
function openCart()  { cartOpen = true;  syncCart(); }
function closeCart() { cartOpen = false; syncCart(); }

function updateCartButton() {
  $("cart-count").textContent = cartIds.length;
  $("cart-total").textContent = money(spent());
}

/* ---------- 5. SAVE / LOAD (localStorage) ---------- */
function saveState() {
  try {
    localStorage.setItem("wallet", String(wallet));
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  } catch (e) {
    console.warn("Could not save to localStorage", e);
  }
}

function loadState() {
  try {
    const savedWallet = localStorage.getItem("wallet");
    if (savedWallet === null) return;
    wallet = Number(savedWallet) || 0;
    const ids = JSON.parse(localStorage.getItem("cartIds") || "[]");
    // keep only ids that still exist in the products list
    cartIds = Array.isArray(ids) ? ids.filter((id) => getProduct(id)) : [];
  } catch (e) {
    wallet = 0;
    cartIds = [];
  }
}

function clearState() {
  try {
    localStorage.removeItem("wallet");
    localStorage.removeItem("cartIds");
  } catch (e) { /* ignore */ }
}

/* ---------- 6. ACTIONS ---------- */
function startShopping() {
  const amount = Math.floor(Number($("wallet-input").value));
  if (!amount || amount <= 0) {
    $("setup-error").textContent = "Enter a wallet amount greater than 0.";
    return;
  }
  $("setup-error").textContent = "";
  wallet = amount;
  cartIds = [];
  notice = "";
  saveState();
  render();
}

function addToCart(id) {
  const product = getProduct(id);
  if (!product || cartIds.includes(id) || product.price > remaining()) return;

  // warn if this item was not part of the best combination
  if (suggestedIds.length > 0 && !suggestedIds.includes(id)) {
    notice = `${product.name} was not part of the best combination for your remaining money. It was added, but check the suggestion below.`;
  } else {
    notice = "";
  }

  cartIds.push(id);
  saveState();
  render();
}

function removeFromCart(id) {
  cartIds = cartIds.filter((x) => x !== id);
  notice = "";
  saveState();
  render();
}

function addAllSuggested() {
  suggestedIds.forEach((id) => {
    const product = getProduct(id);
    if (product && !cartIds.includes(id) && product.price <= remaining()) {
      cartIds.push(id);
    }
  });
  notice = "";
  saveState();
  render();
}

function resetShopping() {
  clearState();
  wallet = 0;
  cartIds = [];
  suggestedIds = [];
  notice = "";
  $("wallet-input").value = "";
  cartOpen = false;
  syncCart();
  render();
}

/* ---------- 7. RENDER ---------- */
function render() {
  const started = wallet > 0;
  $("setup").classList.toggle("hidden", started);
  $("shop").classList.toggle("hidden", !started);
  if (!started) return;

  const left = remaining();

  // wallet bar
  $("wallet-total").textContent = money(wallet);
  $("spent").textContent = money(spent());
  $("remaining").textContent = money(left);
  const percent = Math.max(0, (left / wallet) * 100);
  const fill = $("gauge-fill");
  fill.style.width = percent + "%";
  fill.classList.toggle("low", percent <= 25 && left > 0);
  fill.classList.toggle("empty", left <= 0);

  // run the knapsack on products that are not in the cart and still affordable
  const available = products.filter(
    (p) => !cartIds.includes(p.id) && p.price <= left
  );
  const result = knapsack(available, left);
  suggestedIds = result.chosen.map((p) => p.id);

  renderTabs();
  renderProducts(left);
  renderCart();
  updateCartButton();
  renderSuggestion(result, left);
}

function renderProducts(left) {
  const visible = currentCategory === "all"
    ? products
    : products.filter((p) => p.category === currentCategory);

  if (visible.length === 0) {
    $("products").innerHTML = `<p class="empty-text">No products in this category yet.</p>`;
    return;
  }

  $("products").innerHTML = visible.map((p) => {
    const inCart = cartIds.includes(p.id);
    const tooExpensive = !inCart && p.price > left;
    const suggested = !inCart && suggestedIds.includes(p.id);

    const classes = ["card"];
    if (inCart) classes.push("in-cart");
    if (tooExpensive) classes.push("unaffordable");
    if (suggested) classes.push("suggested");

    let button;
    if (inCart) button = `<button class="btn outline small" disabled>In cart</button>`;
    else if (tooExpensive) button = `<button class="btn outline small" disabled>Not enough money</button>`;
    else button = `<button class="btn primary small" data-add="${p.id}">Add to cart</button>`;

    return `
      <article class="${classes.join(" ")}">
        <div class="thumb">
          <span>🛍️</span>
          <img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.remove()">
        </div>
        <div class="card-body">
          <div class="card-name">${esc(p.name)}</div>
          <div class="card-price">${money(p.price)}</div>
          <div class="card-value">Value: ${p.value} / 10</div>
          ${suggested ? '<span class="tag">Suggested</span>' : ""}
          ${button}
        </div>
      </article>`;
  }).join("");
}

function renderCart() {
  const items = cartItems();
  if (items.length === 0) {
    $("cart").innerHTML = `<li><p class="empty-text">Your cart is empty. Add a product to start spending your wallet.</p></li>`;
    return;
  }
  $("cart").innerHTML = items.map((p) => `
    <li>
      <div class="cart-thumb">
        <span>🛍️</span>
        <img src="${esc(p.image)}" alt="" onerror="this.remove()">
      </div>
      <div class="cart-info">
        <span class="cart-name">${esc(p.name)}</span>
        <span class="cart-price">${money(p.price)}</span>
      </div>
      <button class="remove-btn" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button>
    </li>`).join("");
}

function renderSuggestion(result, left) {
  const noticeEl = $("notice");
  noticeEl.textContent = notice;
  noticeEl.classList.toggle("hidden", !notice);

  const box = $("suggestion");

  if (result.chosen.length === 0) {
    box.innerHTML = left <= 0
      ? `<p class="empty-text">Your wallet is empty. Remove an item or start over to spend differently.</p>`
      : `<p class="empty-text">Nothing else fits in the remaining ${money(left)}.</p>`;
    return;
  }

  const totalPrice = result.chosen.reduce((s, p) => s + p.price, 0);
  box.innerHTML = `
    <ul class="suggest-list">
      ${result.chosen.map((p) => `<li>${esc(p.name)} (${p.category}, ${money(p.price)}, value ${p.value})</li>`).join("")}
    </ul>
    <p class="suggest-stats">
      Total price: <b>${money(totalPrice)}</b><br>
      Total value: <b>${result.totalValue}</b><br>
      Left over: <b>${money(left - totalPrice)}</b>
    </p>
    <button class="btn primary" id="add-all-btn">Add all suggested</button>`;
}

/* ---------- 8. EVENTS ---------- */
$("start-btn").addEventListener("click", startShopping);
$("wallet-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") startShopping();
});
$("reset-btn").addEventListener("click", resetShopping);

$("products").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (btn) addToCart(Number(btn.dataset.add));
});
$("cart").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove]");
  if (btn) removeFromCart(Number(btn.dataset.remove));
});
$("suggestion").addEventListener("click", (e) => {
  if (e.target.closest("#add-all-btn")) addAllSuggested();
});

$("tabs").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cat]");
  if (btn) location.hash = btn.dataset.cat;
});
window.addEventListener("hashchange", () => {
  readCategoryFromHash();
  render();
});

$("cart-btn").addEventListener("click", openCart);
$("cart-close").addEventListener("click", closeCart);
$("cart-overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
});

/* ---------- 9. START ---------- */
loadState();
readCategoryFromHash();
render();