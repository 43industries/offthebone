const CONFIG = {
  name: "Off The Bone Barbecue",
  whatsapp: "254141484744",
  phone: "+254141484744",
  instagram: "https://instagram.com/barbecueoffthebone",
  maps: "https://www.google.com/maps/search/?api=1&query=Ruaka%2C+Kenya",
  pickupDays: 7,
  pickupStart: 12 * 60,
  pickupEnd: 20 * 60,
  pickupStep: 30,
};

const EXTRAS = [
  { id: "extra-sauce", name: "Extra house sauce", price: 100 },
  { id: "extra-fries", name: "Extra fries", price: 200 },
  { id: "extra-bread", name: "Extra house bread", price: 150 },
  { id: "extra-cheese", name: "Extra cheese", price: 100 },
];

const CATEGORIES = [
  { id: "beef", name: "Beef", blurb: "Ribs, brisket, burgers, and sausages.", image: "/images/gallery/ribs-1.jpg" },
  { id: "poultry", name: "Poultry", blurb: "Smoked chicken, built for the table.", image: "/images/gallery/chicken-1.jpg" },
  { id: "sides", name: "Sides", blurb: "Bread, fries, slaw, and sauce.", image: "/images/sides/hero.jpg" },
];

const MENU = [
  { slug: "smoked-beef-ribs", extras: ["extra-sauce", "extra-fries"], name: "Smoked Beef Ribs", category: "beef", price: 2500, featured: true, image: "/images/gallery/ribs-1.jpg",
    description: "Thick-cut beef ribs, smoked low with a peppery bark and a deep, sticky glaze." },
  { slug: "smoked-beef-brisket", extras: ["extra-sauce", "extra-bread"], name: "Smoked Beef Brisket", category: "beef", price: 4000, featured: true, image: "/images/brisket/flatlay.jpg",
    description: "Sliced brisket with a dark bark, tender centre, house sauce, and a side of fries." },
  { slug: "off-the-bone-burger", extras: ["extra-cheese", "extra-sauce"], name: "The Off The Bone Burger", category: "beef", price: 1250, featured: true, image: "/images/gallery/burger-1.jpg",
    description: "Smoked beef, melted cheese, pickles, lettuce, and house sauce on a toasted bun." },
  { slug: "smoked-beef-sausages", extras: ["extra-sauce", "extra-bread"], name: "Smoked Beef Sausages", category: "beef", price: 700, image: "/images/gallery/sausages-1.jpg",
    description: "Halal beef sausages, smoked and sliced, served with house sauce and bread." },
  { slug: "smoked-chicken", extras: ["extra-sauce", "extra-fries"], name: "Smoked Chicken", category: "poultry", price: 900, featured: true, image: "/images/gallery/chicken-1.jpg",
    description: "Halal chicken smoked until the skin crisps and the meat stays juicy." },
  { slug: "chicken-and-fries", extras: ["extra-sauce"], name: "Chicken & Fries", category: "poultry", price: 1100, image: "/images/chicken/flatlay.jpg",
    description: "A smoked chicken plate with seasoned fries and a pot of house sauce." },
  { slug: "house-bread", extras: [], name: "House Bread", category: "sides", price: 300, image: "/images/gallery/bread-1.jpg",
    description: "A warm loaf from the kitchen, sliced thick and made for the table." },
  { slug: "seasoned-fries", extras: ["extra-sauce"], name: "Seasoned Fries", category: "sides", price: 350, image: "/images/sides/hero.jpg",
    description: "Golden fries, seasoned and served with a small pot of house sauce." },
  { slug: "slaw-and-fries", extras: ["extra-sauce"], name: "Slaw & Fries", category: "sides", price: 450, image: "/images/sides/hero.jpg",
    description: "Crunchy slaw and seasoned fries, the quiet counterpoint to the smoke." },
];

const ICONS = {
  bag: '<path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/>',
  menu: '<path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/>',
  close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  flame: '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  insta: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
};

function icon(name, cls = "icon") {
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}

function ksh(amount) {
  return "KSh " + amount.toLocaleString("en-KE");
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

const findDish = (slug) => MENU.find((d) => d.slug === slug);

/* ---------- Cart ---------- */

const CART_KEY = "otb-cart";

const Cart = {
  write(items) {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    updateCartBadge();
  },
  key(slug, extras) {
    return slug + "|" + [...extras].sort().join(",");
  },
  add(slug, qty = 1, extras = []) {
    const items = Cart.read();
    const key = Cart.key(slug, extras);
    const existing = items.find((i) => i.key === key);
    if (existing) existing.qty += qty;
    else items.push({ key, slug, qty, extras: [...extras].sort() });
    Cart.write(items);
  },
  setQty(key, qty) {
    let items = Cart.read();
    if (qty <= 0) items = items.filter((i) => i.key !== key);
    else items.forEach((i) => { if (i.key === key) i.qty = qty; });
    Cart.write(items);
  },
  clear() {
    Cart.write([]);
  },
  read() {
    try {
      const items = JSON.parse(localStorage.getItem(CART_KEY)) || [];
      return items.filter((i) => findDish(i.slug) && Array.isArray(i.extras) && i.extras.every((id) => findDish(i.slug).extras.includes(id)));
    } catch {
      return [];
    }
  },
  unitPrice(item) {
    const dish = findDish(item.slug);
    return dish.price + item.extras.reduce((sum, id) => sum + (EXTRAS.find((e) => e.id === id)?.price || 0), 0);
  },
  lines() {
    return Cart.read().map((item) => {
      const dish = findDish(item.slug);
      const unit = Cart.unitPrice(item);
      return { ...item, dish, unit, total: unit * item.qty, extraNames: item.extras.map((id) => EXTRAS.find((e) => e.id === id)?.name).filter(Boolean) };
    });
  },
  count() {
    return Cart.read().reduce((n, i) => n + i.qty, 0);
  },
  total() {
    return Cart.lines().reduce((n, l) => n + l.total, 0);
  },
};

function updateCartBadge() {
  const n = Cart.count();
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = n;
    el.hidden = n === 0;
  });
}

/* ---------- Layout ---------- */

function renderHeader() {
  const path = location.pathname.replace(/\.html$/, "");
  const links = [
    ["/menu", "Menu"],
    ["/#story", "Story"],
    ["/#how", "How It Works"],
    ["/#contact", "Contact"],
  ];
  const nav = links.map(([href, label]) => `<a href="${href}" class="${path.startsWith(href) && href !== "/" ? "active" : ""}">${label}</a>`).join("");
  const el = document.getElementById("site-header");
  if (!el) return;
  el.className = "site-header";
  el.innerHTML = `
    <div class="container bar">
      <a href="/" class="logo" aria-label="${CONFIG.name} home">
        <span class="name">OFF THE BONE</span>
        <span class="sub">Barbecue · Ruaka</span>
      </a>
      <nav class="nav" aria-label="Primary">${nav}</nav>
      <div class="header-actions">
        <a href="/cart" class="icon-btn" aria-label="Cart">${icon("bag")}<span class="cart-count" data-cart-count hidden>0</span></a>
        <a href="/menu" class="btn btn-primary">Order Now</a>
        <button type="button" class="icon-btn menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-navigation">${icon("menu")}</button>
      </div>
    </div>
    <div class="container mobile-nav" id="mobile-navigation">
      ${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join("")}
      <a href="/cart">Cart</a>
      <a href="/menu" class="btn btn-primary btn-block" style="margin-top:20px;font-family:var(--body);font-size:.62rem">Order Now</a>
    </div>`;

  const toggle = el.querySelector(".menu-toggle");
  const mobile = el.querySelector(".mobile-nav");
  toggle.addEventListener("click", () => {
    const open = !mobile.classList.contains("open");
    mobile.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = icon(open ? "close" : "menu");
  });
  mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggle.click()));
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="/" class="logo"><span class="name">OFF THE BONE</span><span class="sub">Barbecue · Ruaka</span></a>
          <p style="max-width:22rem;margin-top:18px">Halal barbecue, smoked low and slow in Ruaka. Order through the menu and finish on WhatsApp.</p>
          <a href="${CONFIG.instagram}" target="_blank" rel="noopener noreferrer" class="btn btn-outline" style="margin-top:8px">${icon("insta")} Instagram</a>
        </div>
        <div>
          <h4 class="label">Explore</h4>
          <ul><li><a href="/">Home</a></li><li><a href="/menu">Menu</a></li><li><a href="/cart">Cart</a></li><li><a href="/checkout">Checkout</a></li></ul>
        </div>
        <div>
          <h4 class="label">Find Us</h4>
          <ul><li><a href="${CONFIG.maps}" target="_blank" rel="noopener noreferrer">Ruaka, Kenya</a></li></ul>
          <p>Pickup times are selected at checkout.</p>
        </div>
        <div>
          <h4 class="label">Talk To Us</h4>
          <ul><li><a href="tel:${CONFIG.phone}">Call the kitchen</a></li></ul>
          <p>Ordering is completed on WhatsApp. The customer presses Send there.</p>
        </div>
      </div>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${CONFIG.name}</span><span>Orders via WhatsApp</span></div>
    </div>`;
}

let toastTimer;
function toast(message) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.innerHTML = `<span>${esc(message)}</span><a href="/cart">View cart</a>`;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function initReveal() {
  const els = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------- Components ---------- */

function dishCard(d) {
  return `
    <article class="dish" data-reveal>
      <a href="/menu/${d.slug}" class="thumb">
        <img src="${d.image}" alt="${esc(d.name)}" loading="lazy" />
        <span class="tag">${d.category}</span>
      </a>
      <div class="body">
        <div class="row">
          <a href="/menu/${d.slug}"><h3>${esc(d.name)}</h3></a>
          <span class="price">${ksh(d.price)}</span>
        </div>
        <span class="status">available</span>
        <p>${esc(d.description)}</p>
        <div class="actions">
          <a href="/menu/${d.slug}" class="btn btn-outline">Details</a>
          <button type="button" class="btn btn-primary" data-add="${d.slug}">Add</button>
        </div>
      </div>
    </article>`;
}

function bindAddButtons(root = document) {
  root.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dish = findDish(btn.dataset.add);
      Cart.add(dish.slug, 1, []);
      toast(`${dish.name} added`);
    });
  });
}

/* ---------- Pages ---------- */

function initHome() {
  const featured = document.getElementById("featured");
  featured.innerHTML = MENU.filter((d) => d.featured).map(dishCard).join("");
  bindAddButtons(featured);

  document.getElementById("categories").innerHTML = CATEGORIES.map((c, i) => `
    <a href="/menu?category=${c.id}" class="cat" data-reveal>
      <img src="${c.image}" alt="${c.name}" loading="lazy" />
      <span class="shade"></span>
      <span class="info">
        <span class="num">0${i + 1} / ${c.name}</span>
        <h3>${c.name}</h3>
        <p>${c.blurb}</p>
      </span>
    </a>`).join("");

  document.getElementById("min-price").textContent = ksh(Math.min(...MENU.map((d) => d.price)));
  document.getElementById("dish-total").textContent = String(MENU.length).padStart(2, "0");
}

function initMenu() {
  const grid = document.getElementById("menu-grid");
  const count = document.getElementById("menu-count");
  const chips = document.querySelectorAll("[data-filter]");
  const params = new URLSearchParams(location.search);

  const apply = (cat) => {
    const list = cat === "all" ? MENU : MENU.filter((d) => d.category === cat);
    grid.innerHTML = list.map(dishCard).join("");
    count.textContent = `${list.length} dishes`;
    chips.forEach((c) => c.classList.toggle("active", c.dataset.filter === cat));
    bindAddButtons(grid);
    initReveal();
  };

  chips.forEach((chip) => chip.addEventListener("click", () => {
    const cat = chip.dataset.filter;
    const url = new URL(location.href);
    if (cat === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", cat);
    history.replaceState(null, "", url);
    apply(cat);
  }));

  const initial = params.get("category");
  apply(CATEGORIES.some((c) => c.id === initial) ? initial : "all");
}

function initItem() {
  const root = document.getElementById("item");
  const slug = location.pathname.replace(/\/$/, "").split("/").pop().replace(/\.html$/, "");
  const dish = findDish(slug) || findDish(new URLSearchParams(location.search).get("slug"));

  if (!dish) {
    root.innerHTML = `<div class="empty" style="margin:64px 0"><h2 class="display">Dish not found</h2><p class="muted">That plate isn't on the menu.</p><a href="/menu" class="btn btn-primary" style="margin-top:16px">Back to menu</a></div>`;
    return;
  }

  document.title = `${dish.name} | ${CONFIG.name}`;
  const category = CATEGORIES.find((c) => c.id === dish.category);
  const dishExtras = EXTRAS.filter((e) => dish.extras.includes(e.id));
  let qty = 1;
  const selected = new Set();

  root.innerHTML = `
    <div class="crumbs" style="padding-top:32px"><a href="/menu">← Back to menu</a><span>/</span><span>${category.name}</span></div>
    <div class="detail-grid">
      <div class="img"><img src="${dish.image}" alt="${esc(dish.name)}" /></div>
      <div class="detail">
        <p class="eyebrow">${icon("flame")} From the fire</p>
        <h1 class="display">${esc(dish.name)}</h1>
        <div class="price-line"><span class="price">${ksh(dish.price)}</span><span class="label">per plate</span></div>
        <p class="desc">${esc(dish.description)}</p>
        <p class="label" style="margin-top:12px">Price per plate · availability confirmed on WhatsApp</p>
        <div class="extras" ${dishExtras.length ? "" : "hidden"}>
          <p class="label" style="padding-top:20px">Optional extras</p>
          ${dishExtras.map((e) => `
            <label class="extra">
              <span class="left"><input type="checkbox" value="${e.id}" /> <span>${e.name}</span></span>
              <span class="gold">+ ${ksh(e.price)}</span>
            </label>`).join("")}
        </div>
        <div class="buy-row">
          <div><span class="label">Total</span><div class="total" id="item-total"></div></div>
          <div style="display:flex;gap:12px;align-items:center">
            <div class="qty"><button type="button" data-qty="-1" aria-label="Decrease">−</button><span id="item-qty">1</span><button type="button" data-qty="1" aria-label="Increase">+</button></div>
            <button type="button" class="btn btn-primary" id="item-add">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
    <div style="padding-bottom:80px">
      <div class="section-head"><h2 class="display section-title">More from the fire</h2><a href="/menu" class="btn btn-outline">Full menu</a></div>
      <div class="dish-grid" id="more"></div>
    </div>`;

  const update = () => {
    const unit = dish.price + EXTRAS.filter((e) => selected.has(e.id)).reduce((s, e) => s + e.price, 0);
    document.getElementById("item-total").textContent = ksh(unit * qty);
    document.getElementById("item-qty").textContent = qty;
  };
  root.querySelectorAll(".extra input").forEach((cb) => cb.addEventListener("change", () => {
    cb.checked ? selected.add(cb.value) : selected.delete(cb.value);
    update();
  }));
  root.querySelectorAll("[data-qty]").forEach((b) => b.addEventListener("click", () => {
    qty = Math.max(1, Math.min(50, qty + Number(b.dataset.qty)));
    update();
  }));
  document.getElementById("item-add").addEventListener("click", () => {
    Cart.add(dish.slug, qty, [...selected]);
    toast(`${qty} × ${dish.name} added`);
  });
  update();

  const more = document.getElementById("more");
  more.innerHTML = MENU.filter((d) => d.slug !== dish.slug).sort((a, b) => (b.category === dish.category) - (a.category === dish.category)).slice(0, 3).map(dishCard).join("");
  bindAddButtons(more);
}

function initCart() {
  const root = document.getElementById("cart");
  const render = () => {
    const lines = Cart.lines();
    if (!lines.length) {
      root.innerHTML = `<div class="empty" style="margin-bottom:96px"><h2 class="display">Your cart is empty</h2><p class="muted">Add a plate from the menu to get started.</p><a href="/menu" class="btn btn-primary" style="margin-top:16px">Browse the menu ${icon("arrow")}</a></div>`;
      return;
    }
    root.innerHTML = `
      <div class="two-col">
        <div>
          ${lines.map((l) => `
            <div class="cart-item">
              <a href="/menu/${l.slug}"><img src="${l.dish.image}" alt="${esc(l.dish.name)}" /></a>
              <div>
                <div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline">
                  <a href="/menu/${l.slug}"><h3>${esc(l.dish.name)}</h3></a>
                  <span class="muted" style="font-size:.85rem">${ksh(l.unit)} each</span>
                </div>
                ${l.extraNames.length ? `<div class="extras-line">+ ${l.extraNames.join(", ")}</div>` : ""}
                <div class="controls">
                  <div class="qty"><button type="button" data-key="${esc(l.key)}" data-delta="-1" aria-label="Decrease">−</button><span>${l.qty}</span><button type="button" data-key="${esc(l.key)}" data-delta="1" aria-label="Increase">+</button></div>
                  <button type="button" class="link-btn" data-remove="${esc(l.key)}">Remove</button>
                  <span class="line-total">${ksh(l.total)}</span>
                </div>
              </div>
            </div>`).join("")}
          <div style="display:flex;justify-content:space-between;gap:12px;margin-top:20px">
            <a href="/menu" class="btn btn-outline">← Keep browsing</a>
            <button type="button" class="link-btn" id="clear-cart">Clear cart</button>
          </div>
        </div>
        <aside class="card summary">
          <h2 class="display" style="font-size:2.2rem">Order summary</h2>
          ${lines.map((l) => `<div class="row"><span>${l.qty} × ${esc(l.dish.name)}</span><span>${ksh(l.total)}</span></div>`).join("")}
          <div class="total"><span class="label">Total</span><span class="amount">${ksh(Cart.total())}</span></div>
          <a href="/checkout" class="btn btn-primary btn-block" style="margin-top:20px">Checkout ${icon("arrow")}</a>
          <p class="note">Choose a pickup slot at checkout. The order is sent on WhatsApp.</p>
        </aside>
      </div>`;

    root.querySelectorAll("[data-delta]").forEach((b) => b.addEventListener("click", () => {
      const item = Cart.read().find((i) => i.key === b.dataset.key);
      if (item) Cart.setQty(item.key, item.qty + Number(b.dataset.delta));
      render();
    }));
    root.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => {
      Cart.setQty(b.dataset.remove, 0);
      render();
    }));
    document.getElementById("clear-cart").addEventListener("click", () => {
      Cart.clear();
      render();
    });
  };
  render();
}

function pickupDates() {
  const dates = [];
  const now = new Date();
  for (let i = 0; i < CONFIG.pickupDays; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    if (pickupTimes(d).length) dates.push(d);
  }
  return dates;
}

function pickupTimes(date) {
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  const earliest = isToday ? now.getHours() * 60 + now.getMinutes() + 30 : 0;
  const times = [];
  for (let m = CONFIG.pickupStart; m <= CONFIG.pickupEnd; m += CONFIG.pickupStep) {
    if (m >= earliest) times.push(m);
  }
  return times;
}

const dateValue = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parseDate = (v) => { const [y, m, d] = v.split("-").map(Number); return new Date(y, m - 1, d); };
function dateLabel(v) {
  const d = parseDate(v);
  const today = new Date();
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const base = d.toLocaleDateString("en-KE", { weekday: "short", day: "numeric", month: "short" });
  if (d.toDateString() === today.toDateString()) return `Today, ${base}`;
  if (d.toDateString() === tomorrow.toDateString()) return `Tomorrow, ${base}`;
  return base;
}
function timeLabel(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}

function initCheckout() {
  const root = document.getElementById("checkout");
  const lines = Cart.lines();
  if (!lines.length) {
    root.innerHTML = `<div class="empty" style="margin-bottom:96px"><h2 class="display">Nothing to check out</h2><p class="muted">Add a plate from the menu before choosing a pickup slot.</p><a href="/menu" class="btn btn-primary" style="margin-top:16px">Browse the menu ${icon("arrow")}</a></div>`;
    return;
  }
  const total = Cart.total();
  const dates = pickupDates();

  root.innerHTML = `
    <div class="two-col">
      <form id="checkout-form" novalidate>
        <div class="form-section">
          <div class="head"><h2 class="display">Your details</h2><span class="label">01</span></div>
          <div class="fields two">
            <div class="field"><label for="name" class="label">Full name</label><input id="name" autocomplete="name" placeholder="Your name" /><p class="error" data-error="name"></p></div>
            <div class="field"><label for="phone" class="label">Phone number</label><input id="phone" type="tel" autocomplete="tel" placeholder="07xx xxx xxx" /><p class="error" data-error="phone"></p></div>
          </div>
        </div>
        <div class="form-section">
          <div class="head"><h2 class="display">Pickup</h2><span class="label">02</span></div>
          <p class="note">${icon("clock", "icon gold")} Pickup availability: next ${CONFIG.pickupDays} days, ${timeLabel(CONFIG.pickupStart)}–${timeLabel(CONFIG.pickupEnd)}, every ${CONFIG.pickupStep} minutes. Choose a slot that works for you.</p>
          <div class="fields two">
            <div class="field"><label for="pickup-date" class="label">Pickup date</label>
              <select id="pickup-date"><option value="">Select a date</option>${dates.map((d) => `<option value="${dateValue(d)}">${dateLabel(dateValue(d))}</option>`).join("")}</select>
              <p class="error" data-error="date"></p></div>
            <div class="field"><label for="pickup-time" class="label">Pickup time</label>
              <select id="pickup-time" disabled><option value="">Select a date first</option></select>
              <p class="error" data-error="time"></p></div>
          </div>
        </div>
        <div class="form-section">
          <div class="head"><h2 class="display">Notes</h2><span class="label">03 · Optional</span></div>
          <div class="fields"><div class="field"><label for="instructions" class="label">Instructions</label><textarea id="instructions" placeholder="Allergies, gate code, or pickup instructions."></textarea></div></div>
        </div>
        <div id="sent" hidden class="notice" role="status">
          <strong class="gold">WhatsApp opened.</strong> Press <strong>Send</strong> in WhatsApp to place your order. The kitchen will reply to confirm. Opening WhatsApp does not confirm the order on its own.
          <div style="margin-top:14px;display:flex;gap:12px;flex-wrap:wrap"><button type="button" class="btn btn-outline" id="clear-after">Clear cart</button><a href="/menu" class="btn btn-outline">Back to menu</a></div>
        </div>
        <button type="submit" class="btn btn-primary btn-block" style="margin-top:32px;padding:18px">${icon("chat")} Send order on WhatsApp</button>
        <p class="note">This opens WhatsApp with your order message ready. You press Send; the restaurant replies to confirm availability.</p>
      </form>
      <aside class="card summary">
        <h2 class="display" style="font-size:2.2rem">Your order</h2>
        ${lines.map((l) => `<div class="row"><span>${l.qty} × ${esc(l.dish.name)}${l.extraNames.length ? `<br><small>+ ${l.extraNames.join(", ")}</small>` : ""}</span><span>${ksh(l.total)}</span></div>`).join("")}
        <div class="total"><span class="label">Total</span><span class="amount">${ksh(total)}</span></div>
        <p class="note" id="pickup-summary">Pickup: not selected · not selected</p>
        <a href="/cart" class="link-btn" style="display:inline-block;margin-top:12px">Edit cart</a>
      </aside>
    </div>`;

  const form = document.getElementById("checkout-form");
  const dateSel = document.getElementById("pickup-date");
  const timeSel = document.getElementById("pickup-time");
  const summary = document.getElementById("pickup-summary");

  const updateSummary = () => {
    summary.textContent = `Pickup: ${dateSel.value ? dateLabel(dateSel.value) : "not selected"} · ${timeSel.value ? timeLabel(Number(timeSel.value)) : "not selected"}`;
  };
  dateSel.addEventListener("change", () => {
    if (!dateSel.value) {
      timeSel.innerHTML = `<option value="">Select a date first</option>`;
      timeSel.disabled = true;
    } else {
      timeSel.innerHTML = `<option value="">Select a time</option>` + pickupTimes(parseDate(dateSel.value)).map((m) => `<option value="${m}">${timeLabel(m)}</option>`).join("");
      timeSel.disabled = false;
    }
    updateSummary();
  });
  timeSel.addEventListener("change", updateSummary);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const instructions = document.getElementById("instructions").value.trim();
    const errors = {};
    if (!name) errors.name = "Enter your name.";
    if (!phone) errors.phone = "Enter your phone number.";
    else if (!/^[+()\d\s-]{7,}$/.test(phone)) errors.phone = "Enter a valid phone number.";
    if (!dateSel.value) errors.date = "Choose a pickup date.";
    if (!timeSel.value) errors.time = "Choose a pickup time.";
    form.querySelectorAll("[data-error]").forEach((p) => (p.textContent = errors[p.dataset.error] || ""));
    if (Object.keys(errors).length) return;

    const msg = ["Hello OTB! I'd like to place an order.", "", "ORDER DETAILS", ""];
    Cart.lines().forEach((l, i) => {
      msg.push(`${i + 1}. ${l.dish.name} x${l.qty} - ${ksh(l.total)}`);
      if (l.extraNames.length) msg.push(`   Extras: ${l.extraNames.join(", ")}`);
    });
    msg.push("", `TOTAL: ${ksh(Cart.total())}`, "", "CUSTOMER DETAILS", `Name: ${name}`, `Phone: ${phone}`, "", "PICKUP DETAILS", `Date: ${dateLabel(dateSel.value)}`, `Time: ${timeLabel(Number(timeSel.value))}`);
    if (instructions) msg.push("", "INSTRUCTIONS", instructions);
    msg.push("", "Please confirm availability and my order.", "", "Thank you!");

    const url = `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg.join("\n"))}`;
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else location.href = url;
    document.getElementById("sent").hidden = false;
  });
  document.getElementById("clear-after").addEventListener("click", () => {
    Cart.clear();
    location.href = "/menu";
  });
}

/* ---------- Boot ---------- */

document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  const page = document.body.dataset.page;
  ({ home: initHome, menu: initMenu, item: initItem, cart: initCart, checkout: initCheckout })[page]?.();
  document.querySelectorAll("[data-phone]").forEach((a) => (a.href = `tel:${CONFIG.phone}`));
  document.querySelectorAll("[data-maps]").forEach((a) => (a.href = CONFIG.maps));
  updateCartBadge();
  initReveal();
});

window.addEventListener("storage", (e) => { if (e.key === CART_KEY) updateCartBadge(); });
