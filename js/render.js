// ── RENDER MODULE ─────────────────────────────────

function createMenuCard(item, isSpecial = false) {
  const card = document.createElement('div');
  card.className = 'menu-card';
  card.onclick = () => openModal(item.id);

  const discount = item.originalPrice
    ? Math.round((1 - item.price / item.originalPrice) * 100)
    : 0;

  const badge = isSpecial || item.tags.includes('special')
    ? `<span class="card__badge badge--special">⭐ Special</span>`
    : item.tags.includes('popular')
    ? `<span class="card__badge badge--popular">🔥 Popular</span>`
    : '';

  const priceHtml = item.originalPrice
    ? `<span class="card__price--strike">₹${item.originalPrice}</span>
       <span class="card__price card__price--discount">₹${item.price}</span>`
    : `<span class="card__price">₹${item.price}</span>`;

  card.innerHTML = `
    <div class="card__image-wrap">
      <div class="card__emoji">${item.emoji}</div>
      ${badge}
      <div class="card__tag-dot dot--${item.type}"></div>
    </div>
    <div class="card__body">
      <div class="card__category">${item.category}</div>
      <div class="card__name">${item.name}</div>
      <div class="card__desc">${item.desc}</div>
      <div class="card__footer">
        <div>${priceHtml}</div>
        <button class="card__add-btn" onclick="event.stopPropagation(); addToCart(${item.id})" title="Add to cart">+</button>
      </div>
    </div>
  `;
  return card;
}

// ── RENDER HOME ─────────────────────────────────

function renderFeaturedSpecials() {
  const container = document.getElementById('featuredSpecials');
  if (!container) return;
  container.innerHTML = '';
  getSpecials().slice(0, 3).forEach(item => {
    container.appendChild(createMenuCard(item, true));
  });
}

function renderPopularItems() {
  const container = document.getElementById('popularItems');
  if (!container) return;
  container.innerHTML = '';
  getPopular().forEach(item => {
    container.appendChild(createMenuCard(item));
  });
}

// ── RENDER MENU GRID ────────────────────────────

function renderMenuGrid(items) {
  const grid = document.getElementById('menuGrid');
  if (!grid) return;
  grid.innerHTML = '';
  items.forEach(item => grid.appendChild(createMenuCard(item)));
}

// ── RENDER SPECIALS ─────────────────────────────

function renderSpecials() {
  const grid = document.getElementById('specialsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  getSpecials().forEach(item => grid.appendChild(createMenuCard(item, true)));
}

// ── MODAL ───────────────────────────────────────

function openModal(id) {
  const item = getItemById(id);
  if (!item) return;

  const discount = item.originalPrice
    ? Math.round((1 - item.price / item.originalPrice) * 100)
    : 0;

  const priceHtml = item.originalPrice
    ? `<span style="text-decoration:line-through;color:var(--gray-400);font-size:1.1rem;">₹${item.originalPrice}</span>
       &nbsp;<span style="color:var(--green);">₹${item.price}</span>
       &nbsp;<span style="font-size:.8rem;background:var(--green-lt);color:var(--green);padding:2px 8px;border-radius:99px;">${discount}% OFF</span>`
    : `₹${item.price}`;

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-item">
      <div class="modal-item__img">${item.emoji}</div>
      <div class="modal-item__body">
        <div class="modal-item__cat">${item.category}</div>
        <div class="modal-item__name">${item.name}</div>
        <div class="modal-item__desc">${item.desc}</div>
        <div class="modal-item__meta">
          <span class="meta-tag">${item.type === 'veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span>
          <span class="meta-tag meta-tag--cal">🔥 ${item.calories} kcal</span>
          <span class="meta-tag">⭐ ${item.rating}</span>
          ${item.tags.includes('special') ? '<span class="meta-tag" style="background:var(--amber);color:var(--brown);">⭐ Today\'s Special</span>' : ''}
        </div>
        <div class="modal-item__price-row">
          <div class="modal-item__price">${priceHtml}</div>
          <button class="btn btn--primary" onclick="addToCart(${item.id}); closeModal()">Add to Cart</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

// ── STATS ───────────────────────────────────────

function renderStats() {
  const items = getMenuItems();
  const specials = getSpecials();
  const avg = Math.round(items.reduce((s, i) => s + i.price, 0) / items.length);

  document.getElementById('totalItems').textContent    = items.length;
  document.getElementById('todaySpecials').textContent = specials.length;
  document.getElementById('categoriesCount').textContent = CATEGORIES.length;
  document.getElementById('avgPrice').textContent      = avg;
}

// ── COUNTDOWN ───────────────────────────────────

function startCountdown() {
  function update() {
    const now = new Date();
    const end = new Date();
    end.setHours(23, 59, 59, 0);
    const diff = end - now;
    const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    const el = document.getElementById('countdown');
    if (el) el.textContent = `${h}:${m}:${s}`;
  }
  update();
  setInterval(update, 1000);
}

// ── TODAY DATE ──────────────────────────────────

function renderTodayDate() {
  const el = document.getElementById('todayDate');
  if (!el) return;
  const d = new Date();
  el.textContent = d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
}
