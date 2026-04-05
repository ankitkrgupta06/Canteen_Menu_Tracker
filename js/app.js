// ── APP INIT ──────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Render home
  renderTodayDate();
  renderStats();
  renderFeaturedSpecials();
  renderPopularItems();
  buildCategoryPills();

  // Init modules
  initFilters();
  initRouter();
  startCountdown();
  updateCartBadge();

  // Modal close handlers
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    navbar.style.boxShadow = window.scrollY > 20
      ? '0 4px 24px rgba(0,0,0,.3)'
      : '0 2px 16px rgba(0,0,0,.25)';
  });
});

// ── TOAST ─────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}
