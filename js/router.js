// ── ROUTER ────────────────────────────────────────
let currentPage = 'home';

function navigate(page) {
  if (page === currentPage) return;
  currentPage = page;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Page-specific renders
  if (page === 'menu') {
    activeCategory = 'All';
    buildFilterPills('menuFilterPills');
    applyMenuFilters();
  }
  if (page === 'specials') {
    renderSpecials();
  }
  if (page === 'cart') {
    renderCart();
  }

  // Close mobile nav
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initRouter() {
  // Navbar links
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navigate(link.dataset.page);
    });
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
}
