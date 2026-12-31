// ==========================================
// 1. CART FORCE OPEN / CLOSE SETTING
// "open"  = Cart icon opens the cart drawer
// "close" = Cart icon does not open the cart drawer
// ==========================================
const CART_MODE = "close"; // Set to "open" or "close"

// ==========================================
// 2. PRODUCTS & RAZORPAY LINKS
// Place images in "F:\My Website Store 1\images\"
// Paste your Razorpay payment link in paymentLink for each product
// ==========================================
const products = [
  {
    id: 1,
    name: "50 Visual Chart Patterns",
    category: "E-Book",
    price: 99,
    oldPrice: 999,
    badge: "90% OFF",
    image: "images/product1.jpg",
    desc: "Clear UP/DOWN diagrams and concise rules. Mobile & PC friendly.",
    paymentLink: "https://rzp.io/rzp/Eh8Rlj2c"
  },
  {
    id: 2,
    name: "Candlestick Quick Guide",
    category: "Guides",
    price: 79,
    oldPrice: 499,
    badge: "HOT",
    image: "images/product2.jpg",
    desc: "Essential bullish and bearish candlestick setups for beginners.",
    paymentLink: "https://rzp.io/rzp/sghwH7mG"
  },
  {
    id: 3,
    name: "Trading Risk Calculator",
    category: "Guides",
    price: 149,
    oldPrice: 699,
    badge: "NEW",
    image: "images/product3.jpg",
    desc: "Smart tool to calculate stop-loss and position sizing efficiently.",
    paymentLink: "https://rzp.io/rzp/bM42U8O1"
  },
  {
    id: 4,
    name: "Complete Trader Bundle",
    category: "Bundles",
    price: 199,
    oldPrice: 1999,
    badge: "BEST VALUE",
    image: "images/product4.jpg",
    desc: "50 Chart Patterns + Candlestick Guide + Risk Calculator in one bundle.",
    paymentLink: "https://rzp.io/rzp/klHfrDJN"
  }
];

// ==========================================
// 3. PROFESSIONAL LEGAL POLICIES CONTENT
// ==========================================
const POLICY_DOCS = {
  terms: {
    title: "Terms & Conditions",
    html: `
      <h4>Terms & Conditions</h4>
      <p><strong>Effective Date:</strong> December 2026 | <strong>Store:</strong> ChartVisuals</p>
      <p>By accessing or purchasing from ChartVisuals, you agree to be bound by the following Terms & Conditions. Please read them carefully before placing an order.</p>
      <h5>1. Nature of Products</h5>
      <p>ChartVisuals sells strictly <strong>digital products</strong> (e-books, visual trading guides, PDFs, calculators, and digital bundles). No physical items are shipped.</p>
      <h5>2. Pricing, Gateway Fees & Taxes</h5>
      <ul>
        <li>A <strong>2.36% payment gateway fee</strong> is added at checkout to cover secure payment processing.</li>
        <li>Applicable <strong>country-based taxes</strong> (such as GST or local digital taxes) may be added at checkout depending on your billing region.</li>
        <li>Prices and promotional offers are subject to change without prior notice.</li>
      </ul>
      <h5>3. Delivery & Access</h5>
      <p>Upon successful payment confirmation, the digital product or download link is delivered to your <strong>registered email address</strong>.</p>
      <h5>4. Non-Refundable Orders</h5>
      <p>Due to the immediate and irreversible nature of digital content, <strong>all orders are final and non-refundable</strong> once purchased.</p>
      <h5>5. License & Usage Restrictions</h5>
      <p>All materials are licensed for personal, non-commercial use only. Reselling, redistributing, sharing, copying, or republishing any ChartVisuals file without written permission is strictly prohibited.</p>
      <h5>6. Educational Disclaimer</h5>
      <p>All guides and visual chart patterns are provided strictly for educational purposes and do not constitute financial or investment advice.</p>
    `
  },
  privacy: {
    title: "Privacy Policy",
    html: `
      <h4>Privacy Policy</h4>
      <p>ChartVisuals values your privacy and is committed to protecting your personal information.</p>
      <h5>1. Information We Collect</h5>
      <ul>
        <li><strong>Contact Details:</strong> Name and registered email address used for order fulfillment and support.</li>
        <li><strong>Payment Information:</strong> Payments are processed securely through Razorpay. ChartVisuals does not store your card, UPI PIN, or banking credentials.</li>
      </ul>
      <h5>2. How We Use Your Information</h5>
      <ul>
        <li>To deliver purchased digital products to your registered email address.</li>
        <li>To provide customer support and respond to inquiries.</li>
        <li>To prevent unauthorized access, fraud, and policy violations.</li>
      </ul>
      <h5>3. Data Protection & Cookies</h5>
      <p>We use browser local storage solely to remember your policy acceptance preference and improve your browsing experience. We do not sell, rent, or trade your personal information to third parties.</p>
      <h5>4. Contact Regarding Privacy</h5>
      <p>For any privacy-related requests, please email us at <strong>luxuriashop93@gmail.com</strong>.</p>
    `
  },
  refund: {
    title: "Cancellation & Refund Policy",
    html: `
      <h4>Cancellation & Refund Policy</h4>
      <div class="policy-highlight">
        <strong>Important Notice:</strong> All digital product orders on ChartVisuals are <strong>strictly non-refundable</strong>.
      </div>
      <h5>1. Order Cancellation</h5>
      <p>Because digital products are processed and prepared for delivery immediately upon payment confirmation, orders cannot be cancelled once payment has been completed.</p>
      <h5>2. No Refunds</h5>
      <p>Due to the instant, downloadable nature of digital files, we do not offer refunds, returns, or chargebacks for reasons including change of mind, accidental purchase, or failure to read product descriptions prior to checkout.</p>
      <h5>3. Duplicate Payments or Technical Issues</h5>
      <p>If you experience a duplicate charge for the same order or encounter a technical issue preventing access to your purchased file, please contact us within 48 hours at <strong>luxuriashop93@gmail.com</strong> with your payment ID and registered email address.</p>
    `
  },
  shipping: {
    title: "Shipping & Exchange Policy",
    html: `
      <h4>Shipping & Exchange Policy</h4>
      <h5>1. Digital Delivery (Shipping)</h5>
      <p>ChartVisuals deals exclusively in <strong>digital products</strong>. Therefore, there is no physical shipping or courier delivery.</p>
      <p>After your payment is successfully verified, your purchased product or download link will be sent directly to your <strong>registered email address</strong>. Please check your Spam, Promotions, or Junk folder if you do not see the email within a few minutes.</p>
      <h5>2. Delivery Fee</h5>
      <p>Digital email delivery is free of charge. However, a <strong>2.36% payment gateway fee</strong> and applicable country-based taxes are calculated at checkout.</p>
      <h5>3. Exchanges</h5>
      <p>Since all products are digital downloads delivered immediately upon purchase, <strong>exchanges are not available</strong> once an order is completed. Please review the product details carefully before purchasing.</p>
    `
  },
  contact: {
    title: "Contact Us",
    html: `
      <h4>Contact Us</h4>
      <p>Have a question about an order, product access, or store policies? Our support team is here to assist you.</p>
      <div class="contact-card">
        <p style="margin-bottom:6px;"><strong>Brand Name:</strong> ChartVisuals</p>
        <p style="margin-bottom:6px;"><strong>Email Support:</strong> <a href="mailto:luxuriashop93@gmail.com">luxuriashop93@gmail.com</a></p>
        <p style="margin-bottom:0;"><strong>Response Time:</strong> Typically within 24–48 business hours</p>
      </div>
      <h5>When contacting us about an order, please include:</h5>
      <ul>
        <li>Your registered email address used at checkout</li>
        <li>Your Razorpay Payment ID / transaction reference</li>
        <li>The name of the digital product purchased</li>
      </ul>
    `
  }
};

let cart = [];
let currentCategory = "All";

// Render Products
function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = `<p style="color:#64748b;">No products found.</p>`;
    return;
  }

  list.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-img-wrap">
        <span class="offer-badge">${p.badge}</span>
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x260/ede9fe/6d28d9?text=${encodeURIComponent(p.name)}'" />
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-bottom">
          <div class="price-box">
            <strong>₹${p.price}</strong>
            <del>₹${p.oldPrice}</del>
          </div>
          <button class="add-btn" onclick="buyNow(${p.id})">Buy Now</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Direct Razorpay Payment Link redirect (Buy Now button)
function buyNow(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const link = (product.paymentLink || "").trim();
  if (!link || link === "PASTE_YOUR_PAYMENT_LINK_HERE") {
    alert(`The Razorpay payment link for "${product.name}" has not been configured yet.`);
    return;
  }

  window.open(link, "_blank");
}

// Category Filter
function filterCategory(category, el) {
  currentCategory = category;
  document.querySelectorAll(".chip, .nav-item").forEach(btn => btn.classList.remove("active"));
  if (el) el.classList.add("active");

  const filtered = category === "All"
    ? products
    : products.filter(p => p.category === category);
  renderProducts(filtered);
}

// Search Filter
function searchProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(p => {
    const matchCat = currentCategory === "All" || p.category === currentCategory;
    const matchText = p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchText;
  });
  renderProducts(filtered);
}

// Cart Functions
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  toggleCart(true);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartSubtotalEl = document.getElementById("cartSubtotal");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  cartCountEl.textContent = totalQty;
  cartSubtotalEl.textContent = `₹${totalPrice}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty-cart">Your cart is currently empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/100/ede9fe/6d28d9?text=IMG'" />
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <span>₹${item.price * item.qty}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
        <strong>${item.qty}</strong>
        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

// Cart Drawer Toggle (Controlled by CART_MODE)
function toggleCart(forceOpen) {
  const drawer = document.getElementById("cartDrawer");
  const overlay = document.getElementById("cartOverlay");

  if (CART_MODE.toLowerCase() === "close") {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    return;
  }

  const isOpen = typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("open");
  drawer.classList.toggle("open", isOpen);
  overlay.classList.toggle("open", isOpen);
}

// WhatsApp Checkout (When CART_MODE = "open")
function checkoutOrder() {
  if (cart.length === 0) {
    alert("Please add a product to your cart first.");
    return;
  }
  const orderText = cart.map(i => `${i.name} (x${i.qty}) - ₹${i.price * i.qty}`).join("%0A");
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const phone = "919999999999";
  window.open(`https://wa.me/${phone}?text=Hi! I would like to place this order:%0A${orderText}%0ATotal: ₹${total}`, "_blank");
}

// How It Works Modal (Unchanged)
function openModal() {
  document.getElementById("infoModal").classList.add("open");
}

function closeModal() {
  document.getElementById("infoModal").classList.remove("open");
}

// Help & Legal Policies Modal (Menu + Detail View)
function openHelpModal(tab = null) {
  document.getElementById("helpModal").classList.add("open");
  if (tab && POLICY_DOCS[tab]) {
    showPolicyDetail(tab);
  } else {
    showHelpMenu();
  }
}

function closeHelpModal() {
  document.getElementById("helpModal").classList.remove("open");
}

function showHelpMenu() {
  document.getElementById("helpMenuView").style.display = "block";
  document.getElementById("helpDetailView").style.display = "none";
}

function showPolicyDetail(tabKey) {
  const doc = POLICY_DOCS[tabKey] || POLICY_DOCS.terms;
  document.getElementById("policyContent").innerHTML = doc.html;
  document.getElementById("helpMenuView").style.display = "none";
  const detailView = document.getElementById("helpDetailView");
  detailView.style.display = "flex";
  detailView.style.flexDirection = "column";
}

// First-Visit Terms & Privacy Popup (Minimal Style)
function initConsentPopup() {
  const accepted = localStorage.getItem("chartvisuals_policies_accepted");
  if (accepted !== "true") {
    document.getElementById("consentModal").classList.add("open");
  }
}

function acceptPolicies() {
  localStorage.setItem("chartvisuals_policies_accepted", "true");
  document.getElementById("consentModal").classList.remove("open");
}

// Initial render & consent check
renderProducts(products);
initConsentPopup();
