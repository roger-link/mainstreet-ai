const CATEGORIES = [
  { id: "marketing", name: "Marketing", emoji: "📣" },
  { id: "sales", name: "Sales", emoji: "🤝" },
  { id: "support", name: "Support", emoji: "💬" },
  { id: "ops", name: "Operations", emoji: "⚙️" },
  { id: "finance", name: "Finance", emoji: "💵" },
  { id: "hr", name: "HR", emoji: "🧑‍🤝‍🧑" },
  { id: "content", name: "Content & Media", emoji: "🎬" },
];

const state = {
  tools: [],
  category: "all",
  query: "",
};

function iconLetters(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function cardHTML(tool) {
  return `
    <a class="card" href="${tool.url}" target="_blank" rel="noopener sponsored">
      <div class="card-top">
        <div class="card-icon">${iconLetters(tool.name)}</div>
        ${tool.featured ? '<span class="badge badge-featured">Featured</span>' : ""}
      </div>
      <h3>${tool.name}</h3>
      <p class="tagline">${tool.tagline}</p>
      <p class="desc">${tool.description}</p>
      <div class="card-foot">
        <span class="badge badge-price">${tool.pricing}</span>
        <span class="visit">Visit site →</span>
      </div>
    </a>
  `;
}

function render() {
  const grid = document.getElementById("grid");
  const countEl = document.getElementById("result-count");
  if (!grid) return;

  let list = state.tools;
  if (state.category !== "all") {
    list = list.filter((t) => t.category === state.category);
  }
  if (state.query.trim()) {
    const q = state.query.trim().toLowerCase();
    list = list.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }

  // Featured first, then alphabetical
  list = [...list].sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return a.name.localeCompare(b.name);
  });

  if (countEl) {
    countEl.textContent = `${list.length} tool${list.length === 1 ? "" : "s"}`;
  }

  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<div class="empty-state"><h3>No tools match yet</h3><p>Try a different search or category — or be the first to <a href="submit.html">list one</a>.</p></div>`;
}

function renderCategoryBand() {
  const band = document.getElementById("cat-grid");
  if (!band) return;
  band.innerHTML = CATEGORIES.map((c) => {
    const count = state.tools.filter((t) => t.category === c.id).length;
    return `
      <a class="cat-tile" href="#directory" data-cat="${c.id}">
        <div class="emoji">${c.emoji}</div>
        <div class="name">${c.name}</div>
        <div class="count">${count} tools</div>
      </a>
    `;
  }).join("");

  band.querySelectorAll(".cat-tile").forEach((tile) => {
    tile.addEventListener("click", (e) => {
      e.preventDefault();
      setCategory(tile.dataset.cat);
      document.getElementById("directory").scrollIntoView({ behavior: "smooth" });
    });
  });
}

function setCategory(cat) {
  state.category = cat;
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.cat === cat);
  });
  render();
}

function initChips() {
  const chipRow = document.getElementById("chip-row");
  if (!chipRow) return;
  const chips = [
    `<button class="chip active" data-cat="all">All tools</button>`,
    ...CATEGORIES.map(
      (c) => `<button class="chip" data-cat="${c.id}">${c.emoji} ${c.name}</button>`
    ),
  ];
  chipRow.innerHTML = chips.join("");
  chipRow.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => setCategory(chip.dataset.cat));
  });
}

function initSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });
}

function initStats() {
  const total = document.getElementById("stat-total");
  const cats = document.getElementById("stat-cats");
  if (total) total.textContent = state.tools.length;
  if (cats) cats.textContent = CATEGORIES.length;
}

async function init() {
  try {
    const res = await fetch("data/tools.json");
    state.tools = await res.json();
  } catch (err) {
    console.error("Failed to load tools.json", err);
    state.tools = [];
  }
  initChips();
  initSearch();
  initStats();
  renderCategoryBand();
  render();
}

document.addEventListener("DOMContentLoaded", init);
