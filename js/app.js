// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.querySelector('.nav-menu');
const filterBtns = document.querySelectorAll('.filter-btn');
const productModal = document.getElementById('productModal');
const closeProductBtn = document.getElementById('closeProductBtn');
const productModalBody = document.getElementById('productModalBody');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const contactForm = document.getElementById('contactForm');

// Cart State
let cart = JSON.parse(localStorage.getItem('petworld_cart')) || [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Cart modal
    cartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
    cartModal.querySelector('.cart-overlay').addEventListener('click', () => cartModal.classList.remove('active'));
    
    // Mobile menu
    mobileMenuBtn.addEventListener('click', () => navMenu.classList.toggle('active'));
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderProducts();
        });
    });
    
    // Product modal
    closeProductBtn.addEventListener('click', () => productModal.classList.remove('active'));
    productModal.querySelector('.modal-overlay').addEventListener('click', () => productModal.classList.remove('active'));
    
    // Checkout
    checkoutBtn.addEventListener('click', handleCheckout);
    
    // Contact form
    contactForm.addEventListener('submit', handleContactSubmit);
    
    // Smooth scroll for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                navMenu.classList.remove('active');
            }
        });
    });
    
    // Active nav link on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

// Update active nav link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Render Products
function renderProducts() {
    const filteredProducts = currentFilter === 'all' 
        ? products 
        : products.filter(p => p.category === currentFilter);
    
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
            </div>
            <div class="product-info">
                <span class="product-category">${categoryNames[product.category]}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">₺${product.price.toFixed(2)}</span>
                    <div class="product-actions">
                        <button class="product-btn btn-view" onclick="showProductDetail(${product.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="product-btn btn-cart" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Show Product Detail
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    productModalBody.innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <i class="fas ${product.icon}"></i>
            </div>
            <div class="product-detail-info">
                <span class="product-detail-category">${categoryNames[product.category]}</span>
                <h2>${product.name}</h2>
                <p class="product-detail-price">₺${product.price.toFixed(2)}</p>
                <p class="product-detail-description">${product.description}</p>
                <div class="quantity-selector">
                    <label>Adet:</label>
                    <input type="number" id="detailQuantity" value="1" min="1" max="99">
                </div>
                <div class="product-detail-actions">
                    <button class="btn btn-primary" onclick="addToCartFromDetail(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Sepete Ekle
                    </button>
                </div>
            </div>
        </div>
    `;
    
    productModal.classList.add('active');
}

// Add to Cart from Detail
function addToCartFromDetail(productId) {
    const quantity = parseInt(document.getElementById('detailQuantity').value);
    if (quantity < 1) return;
    
    addToCart(productId, quantity);
    productModal.classList.remove('active');
}

// Add to Cart
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity
        });
    }
    
    saveCart();
    updateCart();
    showToast('Ürün sepete eklendi!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
    showToast('Ürün sepetten çıkarıldı!');
}

// Update Cart Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCart();
    }
}

// Update Cart UI
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = `₺${totalPrice.toFixed(2)}`;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 40px; color: var(--text-light);">
                <i class="fas fa-shopping-cart" style="font-size: 48px; margin-bottom: 20px; opacity: 0.5;"></i>
                <p>Sepetiniz boş</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="fas ${item.icon}"></i>
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₺${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Toggle Cart Modal
function toggleCart() {
    cartModal.classList.toggle('active');
}

// Handle Checkout
function handleCheckout() {
    if (cart.length === 0) {
        showToast('Sepetiniz boş!');
        return;
    }
    
    const message = `Siparişinizi tamamlamak istediğinize emin misiniz?\n\nToplam: ${cartTotal.textContent}\n\nBu bir demo sitesidir, gerçek sipariş oluşturulmayacaktır.`;
    
    if (confirm(message)) {
        showToast('Siparişiniz alındı! Teşekkürler.');
        cart = [];
        saveCart();
        updateCart();
        toggleCart();
    }
}

// Handle Contact Form Submit
function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    
    showToast('Mesajınız gönderildi! En kısa sürede dönüş yapacağız.');
    contactForm.reset();
}

// Show Toast Notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('active');
    
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('petworld_cart', JSON.stringify(cart));
}

// Global functions for onclick handlers
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.showProductDetail = showProductDetail;
window.addToCartFromDetail = addToCartFromDetail;
