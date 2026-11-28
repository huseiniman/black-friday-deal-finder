// DealHound — Black Friday 2026 finder logic (vanilla JS, no network).
// data.js must load first and define DEALS, VERDICTS, CATEGORIES.

const grid = document.getElementById("grid");
const searchInput = document.getElementById("search");
const catSelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const offSelect = document.getElementById("off");
const sortSelect = document.getElementById("sort");
const countEl = document.getElementById("count");
const dialog = document.getElementById("detail");

function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

function saved(d) {
  return d.usual - d.sale;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fillSelects() {
  for (const c of CATEGORIES) {
    const o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    catSelect.appendChild(o);
  }
  const stores = [...new Set(DEALS.map((d) => d.store))].sort();
  for (const s of stores) {
    const o = document.createElement("option");
    o.value = s;
    o.textContent = s;
    storeSelect.appendChild(o);
  }
}

function currentDeals() {
  const q = searchInput.value.trim().toLowerCase();
  const cat = catSelect.value;
  const store = storeSelect.value;
  const off = offSelect.value;
  const sort = sortSelect.value;

  let list = DEALS.filter((d) => {
    if (q && !(d.product.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q) || d.blurb.toLowerCase().includes(q))) return false;
    if (cat !== "all" && d.cat !== cat) return false;
    if (store !== "all" && d.store !== store) return false;
    if (off !== "all" && d.pct < Number(off)) return false;
    return true;
  });

  if (sort === "discount") list.sort((a, b) => b.pct - a.pct);
  else if (sort === "cheap") list.sort((a, b) => a.sale - b.sale);
  else if (sort === "pricey") list.sort((a, b) => b.sale - a.sale);
  else if (sort === "name") list.sort((a, b) => a.product.localeCompare(b.product));
  return list;
}

function cardHtml(d) {
  return (
    '<article class="card" tabindex="0" data-id="' + d.id + '">' +
    '<div class="meta"><span>' + esc(d.cat) + '</span><span>' + esc(d.store) + '</span></div>' +
    '<h2>' + esc(d.product) + '</h2>' +
    '<div class="price-row"><span class="sale">' + money(d.sale) + '</span>' +
    '<span class="usual">' + money(d.usual) + '</span>' +
    '<span class="off">-' + d.pct.toFixed(1).replace(/\.0$/, "") + '%</span></div>' +
    '<div class="save">You save ' + money(saved(d)) + '</div>' +
    '<span class="badge ' + d.verdict + '">' + d.verdict + '</span>' +
    '<p class="blurb">' + esc(d.blurb) + '</p>' +
    '<div class="checked-line">Price checked: ' + esc(d.checked) + '</div>' +
    '<a class="store-btn" href="' + esc(d.url) + '" target="_blank" rel="noopener">Lihat di ' + esc(d.store) + ' &nearr;</a>' +
    '</article>'
  );
}

function render() {
  const list = currentDeals();
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">No deals match your filters. Try clearing the search or lowering the discount filter.</p>';
  } else {
    grid.innerHTML = list.map(cardHtml).join("");
  }
  countEl.textContent = "Showing " + list.length + " of " + DEALS.length + " deals";
}

function openDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return;
  document.getElementById("d-title").textContent = d.product;
  document.getElementById("d-meta").textContent = d.store + " · " + d.cat;
  document.getElementById("d-sale").textContent = money(d.sale);
  document.getElementById("d-usual").textContent = money(d.usual);
  document.getElementById("d-off").textContent = "-" + d.pct.toFixed(1).replace(/\.0$/, "") + "%";
  document.getElementById("d-save").textContent = "You save " + money(saved(d)) + " (" + d.pct.toFixed(1).replace(/\.0$/, "") + "% off the usual price).";
  const badge = document.getElementById("d-badge");
  badge.textContent = d.verdict;
  badge.className = "badge " + d.verdict;
  document.getElementById("d-blurb").textContent = d.blurb;
  document.getElementById("d-why").textContent = VERDICTS[d.verdict];
  document.getElementById("d-checked").textContent = "Price checked: " + d.checked + " at " + d.store + ".";
  const link = document.getElementById("d-link");
  link.href = d.url;
  link.textContent = "Lihat di " + d.store + " \u2197";
  const src = document.getElementById("d-source");
  src.href = d.source;
  src.textContent = "Price source";
  dialog.showModal();
}

function renderStats() {
  const total = DEALS.length;
  const avg = DEALS.reduce((s, d) => s + d.pct, 0) / total;
  const biggest = Math.max(...DEALS.map((d) => d.pct));
  const stores = new Set(DEALS.map((d) => d.store)).size;
  document.getElementById("stat-deals").textContent = total;
  document.getElementById("stat-avg").textContent = avg.toFixed(1).replace(/\.0$/, "") + "%";
  document.getElementById("stat-big").textContent = biggest.toFixed(1).replace(/\.0$/, "") + "%";
  document.getElementById("stat-stores").textContent = stores;
}

grid.addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  const card = e.target.closest(".card");
  if (card) openDetail(Number(card.dataset.id));
});
grid.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const card = e.target.closest(".card");
    if (card) openDetail(Number(card.dataset.id));
  }
});
document.getElementById("d-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});

for (const el of [searchInput, catSelect, storeSelect, offSelect, sortSelect]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}

fillSelects();
renderStats();
render();
