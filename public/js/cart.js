// ===================== CART.JS =====================

const CART_KEY = 'datavault_cart';

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(datasetId) {
  const cart = getCart();
  if (cart.includes(datasetId)) {
    showToast('Dataset is already in your cart!', 'error');
    return;
  }
  cart.push(datasetId);
  saveCart(cart);
  showToast('Dataset added to cart!');
}

function removeFromCart(datasetId) {
  let cart = getCart();
  cart = cart.filter(id => id !== datasetId);
  saveCart(cart);
  showToast('Dataset removed from cart.');
  renderCart();
}

function clearCart() {
  saveCart([]);
  renderCart();
}

async function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartSummaryEl = document.getElementById('cartSummary');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartContentEl = document.getElementById('cartContent');
  
  if (!cartItemsEl) return;

  const cart = getCart();

  if (cart.length === 0) {
    if (cartContentEl) cartContentEl.style.display = 'none';
    if (cartEmptyEl) cartEmptyEl.style.display = 'block';
    return;
  }

  if (cartContentEl) cartContentEl.style.display = 'grid';
  if (cartEmptyEl) cartEmptyEl.style.display = 'none';

  // Fetch dataset details
  const datasets = [];
  for (const id of cart) {
    try {
      const res = await fetch(`/api/dataset/${id}`);
      if (res.ok) {
        const data = await res.json();
        datasets.push(data);
      }
    } catch (e) {
      console.error('Failed to fetch dataset', id);
    }
  }

  // Render items
  const gradientMap = {
    ecommerce: 'linear-gradient(135deg, #667eea, #764ba2)',
    social: 'linear-gradient(135deg, #f093fb, #f5576c)',
    finance: 'linear-gradient(135deg, #38f9d7, #43e97b)',
    healthcare: 'linear-gradient(135deg, #00d2ff, #667eea)',
    science: 'linear-gradient(135deg, #f5af19, #f093fb)',
    realestate: 'linear-gradient(135deg, #764ba2, #00d2ff)',
    technology: 'linear-gradient(135deg, #43e97b, #667eea)',
    marketing: 'linear-gradient(135deg, #f5576c, #f5af19)'
  };

  const iconMap = {
    ecommerce: 'fa-shopping-cart',
    social: 'fa-hashtag',
    finance: 'fa-chart-line',
    healthcare: 'fa-heartbeat',
    science: 'fa-flask',
    realestate: 'fa-building',
    technology: 'fa-microchip',
    marketing: 'fa-bullhorn'
  };

  cartItemsEl.innerHTML = datasets.map(d => `
    <div class="cart-item" data-id="${d.id}">
      <div class="cart-item-image" style="background: ${gradientMap[d.category] || gradientMap.ecommerce}">
        <i class="fas ${iconMap[d.category] || 'fa-database'}"></i>
      </div>
      <div class="cart-item-info">
        <h4>${d.name}</h4>
        <span class="item-category">${d.category}</span>
      </div>
      <div class="cart-item-price">$${d.price}</div>
      <button class="cart-item-remove" onclick="removeFromCart(${d.id})" title="Remove">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');

  // Summary
  const subtotal = datasets.reduce((sum, d) => sum + d.price, 0);
  const discount = Math.round(subtotal * 0.1);
  const total = subtotal - discount;

  if (cartSummaryEl) {
    cartSummaryEl.innerHTML = `
      <h3>Order Summary</h3>
      <div class="cart-summary-row">
        <span>Subtotal (${datasets.length} items)</span>
        <span>$${subtotal.toLocaleString()}</span>
      </div>
      <div class="cart-summary-row">
        <span>Bulk Discount (10%)</span>
        <span style="color: var(--accent-green)">-$${discount.toLocaleString()}</span>
      </div>
      <div class="cart-summary-row total">
        <span>Total</span>
        <span>$${total.toLocaleString()}</span>
      </div>
      <button class="btn btn-primary btn-lg" style="width:100%; margin-top: var(--space-xl);" onclick="showToast('Checkout coming soon!')">
        <i class="fas fa-lock"></i> Secure Checkout
      </button>
      <button class="btn btn-secondary btn-sm" style="width:100%; margin-top: var(--space-md);" onclick="clearCart()">
        Clear Cart
      </button>
    `;
  }
}

// Init cart page
document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('cartItems')) {
    renderCart();
  }
});
