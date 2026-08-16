# AURA & CO. — Modern Static E-Commerce Storefront

A clean, premium, responsive, and interactive static e-commerce storefront built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**. 

Designed specifically for modern lifestyle brands, minimalist goods, accessories, and curated consumer products. **Zero backend or database configuration required**, fully deployable to **Vercel**, **GitHub Pages**, or **Netlify** with zero build setup.

---

## ✨ Features

- **Storefront Discovery**: Full-featured product grid with discount badges, price comparisons (₹), star ratings, and review counts.
- **Instant Search**: Real-time product search with keyword matching, clear button, and empty state handler.
- **Interactive Filtering & Sorting**: Filter by category chips (Home, Tech, Wellness, Workspace, Apparel, New Arrivals, Best Sellers) and sort by price (Low to High, High to Low) or ratings.
- **Product Quick View Modal**: Modal popup with large product imagery, descriptions, ratings, and quantity selectors.
- **Slide-out Cart Drawer**: Smooth slide-in cart with quantity adjustments (`+` / `-`), item removal, live subtotal, promo discount calculations, and persistent state via `localStorage`.
- **Wishlist System**: Heart toggle to save favorite items with real-time count badges.
- **Promo Codes**: Built-in coupon system (`SAVE10` for 10% off, `WELCOME15` for 15% off, `AURA20` for 20% off).
- **Checkout & Order Confirmation**: Client-side validated checkout form with order summary and instant confirmation receipt modal.
- **Customer Engagement**: Functional newsletter subscription and contact forms with toast notification feedback.
- **Trust & Social Proof**: Customer guarantee badges and authentic customer review cards.
- **Fully Responsive**: Mobile-first architecture with mobile hamburger navigation and touch-friendly controls.

---

## 🚀 How to Deploy to Vercel in 1 Minute

### Method 1: Deploy via Vercel Web Dashboard (Recommended)

1. Push this project folder to your **GitHub** account.
2. Go to [vercel.com](https://vercel.com) and log in.
3. Click **"Add New..."** → **"Project"**.
4. Select your imported GitHub repository.
5. In the configuration screen:
   - **Framework Preset**: *Other*
   - **Build Command**: *Leave blank*
   - **Output Directory**: *Leave blank* (or `./`)
6. Click **Deploy**. Your store is live instantly with an SSL certificate and CDN!

### Method 2: Deploy via Vercel CLI

```bash
# 1. Install Vercel CLI (if not already installed)
npm install -g vercel

# 2. Run deploy in the project directory
vercel
```

---

## 🛠️ How to Customize

### 1. Adding or Editing Products
Open `script.js` and locate the `PRODUCTS` array at the top of the file:

```javascript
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
    badgeType: "bestseller", // 'new', 'bestseller', 'discount'
    image: "https://images.unsplash.com/photo-...",
    description: "Handcrafted matte textured ceramic vase...",
    featured: true,
    newArrival: false,
    inStock: true
  },
  // Add more products here...
];
```

### 2. Changing Brand Name, Logo, & Colors
Open `style.css` to change theme colors in the `:root` block:

```css
:root {
  --color-primary: #111827;     /* Main text & button color */
  --color-accent: #06b6d4;      /* Brand accent (Cyan) */
  --color-bg: #f8fafc;          /* Background color */
  --color-surface: #ffffff;     /* Card background */
}
```

### 3. Connecting Real Payment Gateways
The checkout form in `script.js` under `handleCheckoutSubmit()` is structured so you can plug in:
- **Razorpay Checkout**: Insert `new Razorpay(options).open()`
- **Stripe Checkout**: Redirect to Stripe Checkout Session URL
- **WhatsApp Order Direct**: Format order text and redirect to `https://wa.me/<phone>?text=...`

---

## 📁 Project Structure

```
├── index.html       # Complete semantic HTML5 storefront structure & modals
├── style.css        # Pure CSS3 styles, responsive layout, animations & themes
├── script.js        # Vanilla JS catalog, cart, filtering, modals & storage
└── README.md        # Documentation and deployment guide
```

---

## 📄 License
This project is open-source and free for personal and commercial use.
