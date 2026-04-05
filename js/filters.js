// ── FILTERS MODULE ───────────────────────────────
let activeCategory = 'All';

function buildFilterPills(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  const all = document.createElement('button');
  all.className = 'filter-pill' + (activeCategory === 'All' ? ' active' : '');
  all.textContent = 'All';
  all.onclick = () => setCategory('All', containerId);
  container.appendChild(all);

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'filter-pill' + (activeCategory === cat.name ? ' active' : '');
    btn.textContent = `${cat.emoji} ${cat.name}`;
    btn.onclick = () => setCategory(cat.name, containerId);
    container.appendChild(btn);
  });
}

function setCategory(cat, containerId) {
  activeCategory = cat;
  buildFilterPills(containerId);
  applyMenuFilters();
}

function buildCategoryPills() {
  const container = document.getElementById('categoryPills');
  if (!container) return;

  CATEGORIES.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-pill';
    btn.innerHTML = `${cat.emoji} ${cat.name}`;
    btn.onclick = () => {
      navigate('menu');
      setTimeout(() => setCategory(cat.name, 'menuFilterPills'), 100);
    };
    container.appendChild(btn);
  });
}

function applyMenuFilters() {
  const search  = (document.getElementById('menuSearch')?.value || '').toLowerCase();
  const sortVal = document.getElementById('menuSort')?.value || 'default';

  let items = getMenuItems();

  // Category filter
  if (activeCategory !== 'All') {
    items = items.filter(i => i.category === activeCategory);
  }

  // Search
  if (search) {
    items = items.filter(i =>
      i.name.toLowerCase().includes(search) ||
      i.desc.toLowerCase().includes(search) ||
      i.category.toLowerCase().includes(search)
    );
  }

  // Sort
  if (sortVal === 'price-asc')  items.sort((a, b) => a.price - b.price);
  if (sortVal === 'price-desc') items.sort((a, b) => b.price - a.price);
  if (sortVal === 'name-asc')   items.sort((a, b) => a.name.localeCompare(b.name));
  if (sortVal === 'popular')    items.sort((a, b) => b.rating - a.rating);

  renderMenuGrid(items);

  const empty = document.getElementById('menuEmpty');
  if (empty) empty.style.display = items.length === 0 ? 'block' : 'none';
}

function initFilters() {
  buildFilterPills('menuFilterPills');

  const searchInput = document.getElementById('menuSearch');
  if (searchInput) {
    searchInput.addEventListener('input', applyMenuFilters);
  }

  const sortSelect = document.getElementById('menuSort');
  if (sortSelect) {
    sortSelect.addEventListener('change', applyMenuFilters);
  }
}
