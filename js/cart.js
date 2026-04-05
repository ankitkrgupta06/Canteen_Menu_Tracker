// ── CART MODULE ──────────────────────────────────
let cart = JSON.parse(localStorage.getItem('cafetrack_cart') || '[]');

function saveCart() {
  localStorage.setItem('cafetrack_cart', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartBadge').textContent = count;
  const badge = document.getElementById('cartBadge');
  badge.classList.remove('bump');
  void badge.offsetWidth; // reflow
  badge.classList.add('bump');
}

function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    const item = getItemById(id);
    if (!item) return;
    cart.push({ id: item.id, name: item.name, price: item.price, emoji: item.emoji, qty: 1 });
  }
  saveCart();
  showToast(`✅ Added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function getCart() { return cart; }

function getCartTotal() {
  return cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const summary   = document.getElementById('cartSummary');
  const empty     = document.getElementById('emptyCart');

  if (cart.length === 0) {
    empty.style.display   = 'block';
    summary.style.display = 'none';
    return;
  }

  empty.style.display   = 'none';
  summary.style.display = 'block';

  // Render items (keep empty-cart div, rebuild others)
  const existingItems = container.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  cart.forEach(item => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="cart-item__emoji">${item.emoji}</div>
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">₹${item.price} × ${item.qty} = <strong>₹${item.price * item.qty}</strong></div>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
      </div>
      <button class="cart-item__remove" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    container.appendChild(el);
  });

  // Summary
  const subtotal = getCartTotal();
  const gst      = Math.round(subtotal * 0.05);
  const grand    = subtotal + gst;

  const rows = document.getElementById('summaryRows');
  rows.innerHTML = cart.map(i =>
    `<div class="summary__row"><span>${i.name} ×${i.qty}</span><span>₹${i.price * i.qty}</span></div>`
  ).join('');

  document.getElementById('cartTotal').textContent = `₹${subtotal}`;
  document.getElementById('cartGST').textContent   = `₹${gst}`;
  document.getElementById('cartGrand').textContent = `₹${grand}`;
}

// ── PLACE ORDER ──
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('placeOrderBtn');
  if (btn) {
    btn.addEventListener('click', placeOrder);
  }
  updateCartBadge();
});

function placeOrder() {
  if (cart.length === 0) return;
  const orderId = 'CF' + Date.now().toString().slice(-6);
  document.getElementById('orderId').textContent = orderId;
  document.getElementById('successOverlay').style.display = 'flex';
  setTimeout(() => { document.getElementById('successOverlay').style.opacity = '1'; }, 10);
  clearCart();
}

function closeSuccess() {
  document.getElementById('successOverlay').style.display = 'none';
  navigate('menu');
}
