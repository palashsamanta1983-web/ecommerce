/**
 * AURA & CO. - Modern Static E-Commerce Storefront
 * Pure Vanilla JavaScript (No Frameworks, No Dependencies)
 * Ready for direct deployment on Vercel or any static host.
 */

// ==========================================================================
// 1. PRODUCT CATALOG DATA (Easy to edit, add, or replace products)
// ==========================================================================
const PRODUCTS = [
  {
    id: 1,
    name: "Aura Minimalist Ceramic Vase",
    category: "home",
    categoryLabel: "Home & Living",
    price: 999,
    oldPrice: 1499,
    rating: 4.9,
    reviewsCount: 142,
    badge: "Best Seller",
    badgeType: "bestseller",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
    description: "Handcrafted matte textured ceramic vase designed for modern aesthetic spaces and dry floral arrangements.",
    featured: true,
    newArrival: false,
    inStock: true
  },
  {
    id: 2,
    name: "Lumen Wireless ANC Headphones",
    category: "tech",
    categoryLabel: "Minimal Tech",
    price: 1999,
    oldPrice: 2999,
    rating: 4.8,
    reviewsCount: 218,
    badge: "Trending",
    badgeType: "new",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
    description: "Premium studio sound, 40-hour battery life, active noise cancellation, and ultra-soft memory foam earcups.",
    featured: true,
    newArrival: true,
    inStock: true
  },
  {
    id: 3,
    name: "Botanical Soy Wax Scented Candle",
    category: "wellness",
    categoryLabel: "Wellness",
    price: 799,
    oldPrice: 1099,
    rating: 4.9,
    reviewsCount: 96,
    badge: "Popular",
    badgeType: "discount",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=800&q=80",
    description: "100% natural soy wax infused with essential amber, cedarwood, and vanilla notes for up to 55 hours of burn time.",
    featured: true,
    newArrival: false,
    inStock: true
  },
  {
    id: 4,
    name: "Nordic Walnut Desk Organizer",
    category: "workspace",
    categoryLabel: "Workspace",
    price: 1499,
    oldPrice: 1999,
    rating: 4.7,
    reviewsCount: 84,
    badge: "New Arrival",
    badgeType: "new",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80",
    description: "Crafted from sustainable solid walnut with dedicated slots for your phone, pens, keys, and desk essentials.",
    featured: false,
    newArrival: true,
    inStock: true
  },
  {
    id: 5,
    name: "Organic Heavyweight Cotton Tee",
    category: "apparel",
    categoryLabel: "Apparel",
    price: 899,
    oldPrice: 1299,
    rating: 4.8,
    reviewsCount: 167,
    badge: "Staff Pick",
    badgeType: "bestseller",
    image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
    description: "Pre-shrunk 240 GSM organic cotton with a tailored relaxed fit and reinforced crew neck collar.",
    featured: false,
    newArrival: false,
    inStock: true
  },
  {
    id: 6,
    name: "Matte Insulated Thermal Tumbler (500ml)",
    category: "wellness",
    categoryLabel: "Wellness",
    price: 1299,
    oldPrice: 1699,
    rating: 4.9,
    reviewsCount: 130,
    badge: "Best Seller",
    badgeType: "bestseller",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    description: "Double-walled vacuum insulation keeps your drinks hot for 12 hours or ice-cold for 24 hours.",
    featured: true,
    newArrival: false,
    inStock: true
  },
  {
    id: 7,
    name: "Precision Aluminum Laptop Stand",
    category: "workspace",
    categoryLabel: "Workspace",
    price: 1599,
    oldPrice: 2199,
    rating: 4.8,
    reviewsCount: 112,
    badge: "Ergonomic",
    badgeType: "discount",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
    description: "Elevate your screen to ergonomic eye level with silicone anti-slip pads and open cooling airflow ventilation.",
    featured: false,
    newArrival: true,
    inStock: true
  },
  {
    id: 8,
    name: "Minimalist Italian Leather Cardholder",
    category: "apparel",
    categoryLabel: "Apparel",
    price: 1199,
    oldPrice: 1799,
    rating: 4.9,
    reviewsCount: 88,
    badge: "Handmade",
    badgeType: "bestseller",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=800&q=80",
    description: "Full-grain vegetable-tanned leather featuring 6 card slots, central cash pocket, and RFID blocking protection.",
    featured: true,
    newArrival: false,
    inStock: true
  }
];

// ==========================================================================
// 2. STATE MANAGEMENT
// ==========================================================================
const State = {
  cart: JSON.parse(localStorage.getItem('aura_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('aura_wishlist')) || [],
  activeCategory: 'all',
  searchQuery: '',
  sortBy: 'featured',
  discountRate: 0,
  appliedPromo: '',
  quickViewProductId: null
};

// Available Promo Codes
const PROMO_CODES = {
  'SAVE10': 0.10,
  'WELCOME15': 0.15,
  'AURA20': 0.20
};

// ==========================================================================
// 3. DOM ELEMENTS
// ==========================================================================
const DOM = {
  // Navigation & Header
  header: document.getElementById('siteHeader'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileNav: document.getElementById('mobileNav'),
  closeMobileNavBtn: document.getElementById('closeMobileNavBtn'),
  cartBtn: document.getElementById('cartBtn'),
  cartCountBadge: document.getElementById('cartCountBadge'),
  wishlistCountBadge: document.getElementById('wishlistCountBadge'),
  
  // Shop & Filters
  productGrid: document.getElementById('productGrid'),
  searchInput: document.getElementById('productSearchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  filterPills: document.querySelectorAll('.filter-pill'),
  sortSelect: document.getElementById('sortSelect'),
  resultsCount: document.getElementById('resultsCount'),
  categoryCards: document.querySelectorAll('.category-card'),

  // Drawers & Modals
  overlayBackdrop: document.getElementById('overlayBackdrop'),
  cartDrawer: document.getElementById('cartDrawer'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  cartItemsList: document.getElementById('cartItemsList'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartDiscountRow: document.getElementById('cartDiscountRow'),
  cartDiscountAmount: document.getElementById('cartDiscountAmount'),
  cartTotal: document.getElementById('cartTotal'),
  promoInput: document.getElementById('promoInput'),
  applyPromoBtn: document.getElementById('applyPromoBtn'),
  proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),
  continueShoppingBtn: document.getElementById('continueShoppingBtn'),

  // Quick View Modal
  quickViewModal: document.getElementById('quickViewModal'),
  closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
  quickViewContent: document.getElementById('quickViewContent'),

  // Checkout Modal
  checkoutModal: document.getElementById('checkoutModal'),
  closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
  checkoutForm: document.getElementById('checkoutForm'),
  checkoutSubtotal: document.getElementById('checkoutSubtotal'),
  checkoutTotal: document.getElementById('checkoutTotal'),
  
  // Order Confirmation Modal
  orderSuccessModal: document.getElementById('orderSuccessModal'),
  closeSuccessBtn: document.getElementById('closeSuccessBtn'),
  orderIdText: document.getElementById('orderIdText'),
  orderItemsSummary: document.getElementById('orderItemsSummary'),
  orderTotalSuccess: document.getElementById('orderTotalSuccess'),

  // Newsletter & Contact
  newsletterForm: document.getElementById('newsletterForm'),
  newsletterEmail: document.getElementById('newsletterEmail'),
  newsletterFeedback: document.getElementById('newsletterFeedback'),
  contactForm: document.getElementById('contactForm'),
  contactFeedback: document.getElementById('contactFeedback'),

  // Global Utilities
  toastContainer: document.getElementById('toastContainer'),
  backToTopBtn: document.getElementById('backToTopBtn')
};

// ==========================================================================
// 4. CORE INITIALIZATION
// ==========================================================================
function init() {
  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
  attachEventListeners();
  initScrollListeners();
}

// ==========================================================================
// 5. PRODUCT RENDERING & FILTERING
// ==========================================================================
function getFilteredProducts() {
  let filtered = [...PRODUCTS];

  // 1. Category Filter
  if (State.activeCategory === 'new') {
    filtered = filtered.filter(p => p.newArrival);
  } else if (State.activeCategory === 'bestseller') {
    filtered = filtered.filter(p => p.badgeType === 'bestseller');
  } else if (State.activeCategory === 'featured') {
    filtered = filtered.filter(p => p.featured);
  } else if (State.activeCategory !== 'all') {
    filtered = filtered.filter(p => p.category === State.activeCategory);
  }

  // 2. Search Query Filter
  if (State.searchQuery.trim() !== '') {
    const q = State.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q)
    );
  }

  // 3. Sorting
  if (State.sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (State.sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (State.sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (State.sortBy === 'newest') {
    filtered.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
  }

  return filtered;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  
  if (DOM.resultsCount) {
    DOM.resultsCount.textContent = `Showing ${filteredProducts.length} of ${PRODUCTS.length} products`;
  }

  if (filteredProducts.length === 0) {
    DOM.productGrid.innerHTML = `
      <div class="no-products-view" id="noProductsView">
        <svg class="no-products-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 14a4 4 0 100-8 4 4 0 000 8z" />
        </svg>
        <h3>No matching products found</h3>
        <p>Try checking your spelling or clearing search and category filters.</p>
        <button class="btn btn-outline btn-sm" id="resetFiltersBtn">Reset Filters</button>
      </div>
    `;
    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        State.searchQuery = '';
        State.activeCategory = 'all';
        State.sortBy = 'featured';
        if (DOM.searchInput) DOM.searchInput.value = '';
        if (DOM.clearSearchBtn) DOM.clearSearchBtn.classList.remove('visible');
        if (DOM.sortSelect) DOM.sortSelect.value = 'featured';
        updateFilterPillUI();
        renderProducts();
      });
    }
    return;
  }

  DOM.productGrid.innerHTML = filteredProducts.map(product => {
    const isWishlisted = State.wishlist.includes(product.id);
    const discountPercent = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;
    
    return `
      <article class="product-card" id="product-${product.id}" data-id="${product.id}">
        <div class="product-media">
          <img src="${product.image}" alt="${escapeHtml(product.name)}" loading="lazy" />
          
          <div class="product-badges">
            ${product.badge ? `<span class="badge badge-${product.badgeType || 'new'}">${product.badge}</span>` : ''}
            ${discountPercent > 0 ? `<span class="badge badge-discount">-${discountPercent}%</span>` : ''}
          </div>

          <button class="wishlist-toggle-btn ${isWishlisted ? 'active' : ''}" 
                  data-id="${product.id}" 
                  aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}" 
                  id="wishlist-btn-${product.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>

          <button class="quick-view-trigger" data-id="${product.id}" id="quickview-trigger-${product.id}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            Quick View
          </button>
        </div>

        <div class="product-info">
          <span class="product-category">${product.categoryLabel}</span>
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <p class="product-desc">${escapeHtml(product.description)}</p>

          <div class="product-rating">
            <span class="product-rating-stars">★★★★★</span>
            <span style="font-weight:700; color:var(--color-primary);">${product.rating}</span>
            <span class="product-rating-count">(${product.reviewsCount})</span>
          </div>

          <div class="product-footer">
            <div class="product-pricing">
              <span class="price-current">₹${product.price.toLocaleString('en-IN')}</span>
              ${product.oldPrice ? `<span class="price-old">₹${product.oldPrice.toLocaleString('en-IN')}</span>` : ''}
            </div>

            <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${product.id}" id="add-to-cart-${product.id}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="8" cy="21" r="1"/>
                <circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function updateFilterPillUI() {
  DOM.filterPills.forEach(pill => {
    if (pill.dataset.category === State.activeCategory) {
      pill.classList.add('active');
    } else {
      pill.classList.remove('active');
    }
  });
}

// ==========================================================================
// 6. CART MANAGEMENT & DRAWER
// ==========================================================================
function addToCart(productId, quantity = 1) {
  const product = PRODUCTS.find(p => p.id === Number(productId));
  if (!product) return;

  const existingItemIndex = State.cart.findIndex(item => item.id === product.id);

  if (existingItemIndex > -1) {
    State.cart[existingItemIndex].quantity += quantity;
  } else {
    State.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      categoryLabel: product.categoryLabel,
      quantity: quantity
    });
  }

  saveCart();
  renderCartDrawer();
  updateCartBadge();
  showToast(`Added "${product.name}" to cart!`, 'success');

  // Trigger Badge pop animation
  if (DOM.cartCountBadge) {
    DOM.cartCountBadge.classList.add('pop');
    setTimeout(() => DOM.cartCountBadge.classList.remove('pop'), 350);
  }
}

function updateCartQuantity(productId, newQty) {
  productId = Number(productId);
  if (newQty <= 0) {
    removeFromCart(productId);
    return;
  }

  const item = State.cart.find(item => item.id === productId);
  if (item) {
    item.quantity = newQty;
    saveCart();
    renderCartDrawer();
    updateCartBadge();
  }
}

function removeFromCart(productId) {
  productId = Number(productId);
  const item = State.cart.find(item => item.id === productId);
  State.cart = State.cart.filter(item => item.id !== productId);
  saveCart();
  renderCartDrawer();
  updateCartBadge();
  if (item) {
    showToast(`Removed "${item.name}" from cart`, 'info');
  }
}

function saveCart() {
  localStorage.setItem('aura_cart', JSON.stringify(State.cart));
}

function calculateCartTotals() {
  const subtotal = State.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = Math.round(subtotal * State.discountRate);
  const total = Math.max(0, subtotal - discountAmount);

  return { subtotal, discountAmount, total };
}

function renderCartDrawer() {
  if (!DOM.cartItemsList) return;

  if (State.cart.length === 0) {
    DOM.cartItemsList.innerHTML = `
      <div class="empty-cart-state" id="emptyCartState">
        <svg class="empty-cart-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <h4>Your cart is empty</h4>
        <p style="font-size:0.875rem; margin-top:0.35rem;">Discover our products and add them to your shopping bag.</p>
        <button class="btn btn-primary btn-sm" id="cartStartShoppingBtn" style="margin-top:1.25rem;">Explore Catalog</button>
      </div>
    `;

    const startBtn = document.getElementById('cartStartShoppingBtn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        closeAllModals();
        scrollToSection('shop');
      });
    }

    if (DOM.proceedCheckoutBtn) DOM.proceedCheckoutBtn.disabled = true;
  } else {
    DOM.cartItemsList.innerHTML = State.cart.map(item => `
      <div class="cart-item-card" id="cart-item-${item.id}">
        <img src="${item.image}" alt="${escapeHtml(item.name)}" class="cart-item-img" />
        <div class="cart-item-info">
          <h4>${escapeHtml(item.name)}</h4>
          <div class="cart-item-price">₹${item.price.toLocaleString('en-IN')}</div>
          
          <div class="quantity-stepper">
            <button class="qty-btn qty-minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span class="qty-display">${item.quantity}</span>
            <button class="qty-btn qty-plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          </svg>
        </button>
      </div>
    `).join('');

    if (DOM.proceedCheckoutBtn) DOM.proceedCheckoutBtn.disabled = false;
  }

  const { subtotal, discountAmount, total } = calculateCartTotals();

  if (DOM.cartSubtotal) DOM.cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  
  if (DOM.cartDiscountRow) {
    if (discountAmount > 0) {
      DOM.cartDiscountRow.style.display = 'flex';
      if (DOM.cartDiscountAmount) DOM.cartDiscountAmount.textContent = `-₹${discountAmount.toLocaleString('en-IN')} (${State.appliedPromo})`;
    } else {
      DOM.cartDiscountRow.style.display = 'none';
    }
  }

  if (DOM.cartTotal) DOM.cartTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function updateCartBadge() {
  const totalCount = State.cart.reduce((sum, item) => sum + item.quantity, 0);
  if (DOM.cartCountBadge) {
    DOM.cartCountBadge.textContent = totalCount;
  }
}

// ==========================================================================
// 7. WISHLIST MANAGEMENT
// ==========================================================================
function toggleWishlist(productId) {
  productId = Number(productId);
  const index = State.wishlist.indexOf(productId);
  const product = PRODUCTS.find(p => p.id === productId);

  if (index > -1) {
    State.wishlist.splice(index, 1);
    showToast(`Removed "${product ? product.name : 'Item'}" from wishlist`, 'info');
  } else {
    State.wishlist.push(productId);
    showToast(`Saved "${product ? product.name : 'Item'}" to your wishlist!`, 'success');
  }

  localStorage.setItem('aura_wishlist', JSON.stringify(State.wishlist));
  updateWishlistBadge();
  renderProducts();
}

function updateWishlistBadge() {
  if (DOM.wishlistCountBadge) {
    DOM.wishlistCountBadge.textContent = State.wishlist.length;
  }
}

// ==========================================================================
// 8. QUICK VIEW MODAL
// ==========================================================================
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === Number(productId));
  if (!product) return;

  State.quickViewProductId = product.id;
  const isWishlisted = State.wishlist.includes(product.id);

  DOM.quickViewContent.innerHTML = `
    <div class="quickview-gallery">
      <img src="${product.image}" alt="${escapeHtml(product.name)}" />
    </div>

    <div class="quickview-details">
      <span class="quickview-tag">${product.categoryLabel}</span>
      <h2 class="quickview-title">${escapeHtml(product.name)}</h2>

      <div class="product-rating" style="margin-bottom:0.75rem;">
        <span class="product-rating-stars">★★★★★</span>
        <span style="font-weight:700; color:var(--color-primary);">${product.rating}</span>
        <span class="product-rating-count">(${product.reviewsCount} customer reviews)</span>
      </div>

      <div class="quickview-price-row">
        <span class="quickview-current-price">₹${product.price.toLocaleString('en-IN')}</span>
        ${product.oldPrice ? `<span class="quickview-old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>` : ''}
      </div>

      <p class="quickview-desc">${escapeHtml(product.description)}</p>

      <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1.5rem;">
        <label for="qv-qty-input" style="font-weight:600; font-size:0.875rem;">Quantity:</label>
        <div class="quantity-stepper">
          <button class="qty-btn" id="qv-minus-btn">−</button>
          <span class="qty-display" id="qv-qty-display">1</span>
          <button class="qty-btn" id="qv-plus-btn">+</button>
        </div>
      </div>

      <div class="quickview-actions">
        <button class="btn btn-primary btn-block" id="qv-add-cart-btn">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="8" cy="21" r="1"/>
            <circle cx="19" cy="21" r="1"/>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
          </svg>
          Add to Cart
        </button>
      </div>
    </div>
  `;

  // Attach quick view stepper events
  let qvQty = 1;
  const minusBtn = document.getElementById('qv-minus-btn');
  const plusBtn = document.getElementById('qv-plus-btn');
  const qtyDisplay = document.getElementById('qv-qty-display');
  const addCartBtn = document.getElementById('qv-add-cart-btn');

  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      if (qvQty > 1) {
        qvQty--;
        qtyDisplay.textContent = qvQty;
      }
    });
  }

  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      qvQty++;
      qtyDisplay.textContent = qvQty;
    });
  }

  if (addCartBtn) {
    addCartBtn.addEventListener('click', () => {
      addToCart(product.id, qvQty);
      closeAllModals();
      openCartDrawer();
    });
  }

  openModal(DOM.quickViewModal);
}

// ==========================================================================
// 9. CHECKOUT & ORDER SUBMISSION
// ==========================================================================
function openCheckoutModal() {
  if (State.cart.length === 0) {
    showToast('Your cart is empty. Add items first!', 'warning');
    return;
  }

  closeCartDrawer();
  const { subtotal, discountAmount, total } = calculateCartTotals();

  if (DOM.checkoutSubtotal) DOM.checkoutSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (DOM.checkoutTotal) DOM.checkoutTotal.textContent = `₹${total.toLocaleString('en-IN')}`;

  openModal(DOM.checkoutModal);
}

function handleCheckoutSubmit(e) {
  e.preventDefault();

  const formData = new FormData(DOM.checkoutForm);
  const fullName = formData.get('fullName');
  const email = formData.get('email');
  const phone = formData.get('phone');
  const address = formData.get('address');
  const city = formData.get('city');
  const state = formData.get('state');
  const pincode = formData.get('pincode');
  const paymentMethod = formData.get('paymentMethod');

  // Simple robust frontend validation
  if (!fullName || !email || !phone || !address || !city || !state || !pincode) {
    showToast('Please fill out all required shipping fields.', 'warning');
    return;
  }

  const { subtotal, discountAmount, total } = calculateCartTotals();
  const orderId = 'AURA-' + Math.floor(100000 + Math.random() * 900000);

  // Populate Order Success Modal
  if (DOM.orderIdText) DOM.orderIdText.textContent = `#${orderId}`;
  if (DOM.orderTotalSuccess) DOM.orderTotalSuccess.textContent = `₹${total.toLocaleString('en-IN')}`;
  
  if (DOM.orderItemsSummary) {
    DOM.orderItemsSummary.innerHTML = State.cart.map(item => `
      <div style="display:flex; justify-content:space-between; font-size:0.875rem; margin-bottom:0.4rem; color:var(--color-text-muted);">
        <span>${escapeHtml(item.name)} × ${item.quantity}</span>
        <strong>₹${(item.price * item.quantity).toLocaleString('en-IN')}</strong>
      </div>
    `).join('');
  }

  // Clear Cart
  State.cart = [];
  State.discountRate = 0;
  State.appliedPromo = '';
  saveCart();
  updateCartBadge();
  renderCartDrawer();

  // Reset form
  DOM.checkoutForm.reset();
  closeModal(DOM.checkoutModal);
  openModal(DOM.orderSuccessModal);
}

// ==========================================================================
// 10. MODAL & DRAWER CONTROLLER
// ==========================================================================
function openModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.add('open');
  if (DOM.overlayBackdrop) DOM.overlayBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove('open');
  checkOverlayState();
}

function openCartDrawer() {
  renderCartDrawer();
  if (DOM.cartDrawer) DOM.cartDrawer.classList.add('open');
  if (DOM.overlayBackdrop) DOM.overlayBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
  if (DOM.cartDrawer) DOM.cartDrawer.classList.remove('open');
  checkOverlayState();
}

function openMobileNav() {
  if (DOM.mobileNav) DOM.mobileNav.classList.add('open');
  if (DOM.overlayBackdrop) DOM.overlayBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
  if (DOM.mobileNav) DOM.mobileNav.classList.remove('open');
  checkOverlayState();
}

function closeAllModals() {
  if (DOM.cartDrawer) DOM.cartDrawer.classList.remove('open');
  if (DOM.mobileNav) DOM.mobileNav.classList.remove('open');
  if (DOM.quickViewModal) DOM.quickViewModal.classList.remove('open');
  if (DOM.checkoutModal) DOM.checkoutModal.classList.remove('open');
  if (DOM.orderSuccessModal) DOM.orderSuccessModal.classList.remove('open');
  if (DOM.overlayBackdrop) DOM.overlayBackdrop.classList.remove('active');
  document.body.style.overflow = '';
}

function checkOverlayState() {
  const isAnyOpen = (DOM.cartDrawer && DOM.cartDrawer.classList.contains('open')) ||
                    (DOM.mobileNav && DOM.mobileNav.classList.contains('open')) ||
                    (DOM.quickViewModal && DOM.quickViewModal.classList.contains('open')) ||
                    (DOM.checkoutModal && DOM.checkoutModal.classList.contains('open')) ||
                    (DOM.orderSuccessModal && DOM.orderSuccessModal.classList.contains('open'));

  if (!isAnyOpen) {
    if (DOM.overlayBackdrop) DOM.overlayBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ==========================================================================
// 11. TOAST NOTIFICATION SYSTEM
// ==========================================================================
function showToast(message, type = 'info') {
  if (!DOM.toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  let iconSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="16" x2="12" y2="12"/>
      <line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  `;

  if (type === 'success') {
    iconSvg = `
      <svg style="color:var(--color-success);" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    `;
  } else if (type === 'warning') {
    iconSvg = `
      <svg style="color:var(--color-warning);" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    `;
  }

  toast.innerHTML = `${iconSvg} <span>${escapeHtml(message)}</span>`;
  DOM.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('toast-leave');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================================================
// 12. EVENT LISTENERS
// ==========================================================================
function attachEventListeners() {
  // Mobile Nav Toggles
  if (DOM.mobileMenuBtn) DOM.mobileMenuBtn.addEventListener('click', openMobileNav);
  if (DOM.closeMobileNavBtn) DOM.closeMobileNavBtn.addEventListener('click', closeMobileNav);

  // Cart Drawer Toggles
  if (DOM.cartBtn) DOM.cartBtn.addEventListener('click', openCartDrawer);
  if (DOM.closeCartBtn) DOM.closeCartBtn.addEventListener('click', closeCartDrawer);
  if (DOM.continueShoppingBtn) DOM.continueShoppingBtn.addEventListener('click', closeCartDrawer);
  if (DOM.proceedCheckoutBtn) DOM.proceedCheckoutBtn.addEventListener('click', openCheckoutModal);

  // Modal Closers
  if (DOM.closeQuickViewBtn) DOM.closeQuickViewBtn.addEventListener('click', () => closeModal(DOM.quickViewModal));
  if (DOM.closeCheckoutBtn) DOM.closeCheckoutBtn.addEventListener('click', () => closeModal(DOM.checkoutModal));
  if (DOM.closeSuccessBtn) DOM.closeSuccessBtn.addEventListener('click', () => closeModal(DOM.orderSuccessModal));
  if (DOM.overlayBackdrop) DOM.overlayBackdrop.addEventListener('click', closeAllModals);

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Search Input
  if (DOM.searchInput) {
    DOM.searchInput.addEventListener('input', (e) => {
      State.searchQuery = e.target.value;
      if (DOM.clearSearchBtn) {
        if (State.searchQuery.length > 0) {
          DOM.clearSearchBtn.classList.add('visible');
        } else {
          DOM.clearSearchBtn.classList.remove('visible');
        }
      }
      renderProducts();
    });
  }

  if (DOM.clearSearchBtn) {
    DOM.clearSearchBtn.addEventListener('click', () => {
      State.searchQuery = '';
      DOM.searchInput.value = '';
      DOM.clearSearchBtn.classList.remove('visible');
      renderProducts();
    });
  }

  // Filter Pills
  DOM.filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      State.activeCategory = pill.dataset.category;
      updateFilterPillUI();
      renderProducts();
    });
  });

  // Category Cards in Featured Section
  DOM.categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      if (cat) {
        State.activeCategory = cat;
        updateFilterPillUI();
        renderProducts();
        scrollToSection('shop');
      }
    });
  });

  // Sort Dropdown
  if (DOM.sortSelect) {
    DOM.sortSelect.addEventListener('change', (e) => {
      State.sortBy = e.target.value;
      renderProducts();
    });
  }

  // Product Grid Event Delegation (Add to Cart, Wishlist, Quick View)
  if (DOM.productGrid) {
    DOM.productGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.add-to-cart-btn');
      if (addBtn) {
        const id = addBtn.dataset.id;
        addToCart(id);
        return;
      }

      const wishBtn = e.target.closest('.wishlist-toggle-btn');
      if (wishBtn) {
        const id = wishBtn.dataset.id;
        toggleWishlist(id);
        return;
      }

      const qvBtn = e.target.closest('.quick-view-trigger');
      if (qvBtn) {
        const id = qvBtn.dataset.id;
        openQuickView(id);
        return;
      }
    });
  }

  // Cart Items Stepper / Remove Delegation
  if (DOM.cartItemsList) {
    DOM.cartItemsList.addEventListener('click', (e) => {
      const plusBtn = e.target.closest('.qty-plus');
      if (plusBtn) {
        const id = plusBtn.dataset.id;
        const item = State.cart.find(i => i.id === Number(id));
        if (item) updateCartQuantity(id, item.quantity + 1);
        return;
      }

      const minusBtn = e.target.closest('.qty-minus');
      if (minusBtn) {
        const id = minusBtn.dataset.id;
        const item = State.cart.find(i => i.id === Number(id));
        if (item) updateCartQuantity(id, item.quantity - 1);
        return;
      }

      const removeBtn = e.target.closest('.cart-item-remove');
      if (removeBtn) {
        const id = removeBtn.dataset.id;
        removeFromCart(id);
        return;
      }
    });
  }

  // Apply Coupon / Promo Code
  if (DOM.applyPromoBtn && DOM.promoInput) {
    DOM.applyPromoBtn.addEventListener('click', () => {
      const code = DOM.promoInput.value.trim().toUpperCase();
      if (!code) {
        showToast('Please enter a coupon code', 'warning');
        return;
      }

      if (PROMO_CODES[code]) {
        State.discountRate = PROMO_CODES[code];
        State.appliedPromo = code;
        renderCartDrawer();
        showToast(`Promo "${code}" applied! ${PROMO_CODES[code] * 100}% off your order.`, 'success');
        DOM.promoInput.value = '';
      } else {
        showToast('Invalid coupon code. Try "SAVE10" or "WELCOME15"', 'warning');
      }
    });
  }

  // Checkout Form Submission
  if (DOM.checkoutForm) {
    DOM.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
  }

  // Newsletter Form
  if (DOM.newsletterForm) {
    DOM.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = DOM.newsletterEmail.value.trim();
      if (!email || !email.includes('@')) {
        showToast('Please enter a valid email address.', 'warning');
        return;
      }
      DOM.newsletterFeedback.textContent = '✓ Subscribed successfully! Use promo code WELCOME15 for 15% off.';
      DOM.newsletterFeedback.classList.add('success');
      DOM.newsletterEmail.value = '';
      showToast('Thank you for subscribing! Check your promo code.', 'success');
    });
  }

  // Contact Form
  if (DOM.contactForm) {
    DOM.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      DOM.contactFeedback.textContent = '✓ Thank you! Your message has been received. Our team will contact you within 24 hours.';
      DOM.contactFeedback.classList.add('success');
      DOM.contactForm.reset();
      showToast('Message sent successfully!', 'success');
    });
  }

  // Back to top button
  if (DOM.backToTopBtn) {
    DOM.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Nav Smooth Link Scrolling
  document.querySelectorAll('.mobile-nav-link, .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        closeMobileNav();
        const el = document.querySelector(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
}

// ==========================================================================
// 13. SCROLL & UI HELPERS
// ==========================================================================
function initScrollListeners() {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header shadow effect
    if (DOM.header) {
      if (scrollY > 30) {
        DOM.header.classList.add('scrolled');
      } else {
        DOM.header.classList.remove('scrolled');
      }
    }

    // Back to top button visibility
    if (DOM.backToTopBtn) {
      if (scrollY > 400) {
        DOM.backToTopBtn.classList.add('visible');
      } else {
        DOM.backToTopBtn.classList.remove('visible');
      }
    }
  }, { passive: true });
}

function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Boot on DOMContentLoaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
