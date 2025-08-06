// Shopping Cart Functionality
class ShoppingCart {
    constructor() {
        this.items = [];
        this.total = 0;
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.updateCartCount();
        this.bindEvents();
    }

    bindEvents() {
        // Cart icon click
        document.getElementById('cart-icon').addEventListener('click', (e) => {
            e.preventDefault();
            this.showCart();
        });

        // Close cart
        document.getElementById('close-cart').addEventListener('click', () => {
            this.hideCart();
        });

        // Close cart when clicking outside
        document.getElementById('cart-modal').addEventListener('click', (e) => {
            if (e.target.id === 'cart-modal') {
                this.hideCart();
            }
        });

        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-add-cart')) {
                const coinCard = e.target.closest('.coin-card');
                const coinId = coinCard.dataset.id;
                const coinName = coinCard.querySelector('h3').textContent;
                const coinPrice = coinCard.querySelector('.coin-price').textContent;
                const coinImage = coinCard.querySelector('img').src;
                
                this.addItem({
                    id: coinId,
                    name: coinName,
                    price: coinPrice,
                    image: coinImage,
                    quantity: 1
                });
            }
        });

        // Quick view buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-quick-view')) {
                const coinCard = e.target.closest('.coin-card');
                this.showQuickView(coinCard);
            }
        });

        // Close quick view
        document.getElementById('close-quick-view').addEventListener('click', () => {
            this.hideQuickView();
        });

        // Close quick view when clicking outside
        document.getElementById('quick-view-modal').addEventListener('click', (e) => {
            if (e.target.id === 'quick-view-modal') {
                this.hideQuickView();
            }
        });

        // Checkout button
        document.getElementById('checkout-btn').addEventListener('click', () => {
            this.checkout();
        });
    }

    addItem(item) {
        const existingItem = this.items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push(item);
        }
        
        this.updateTotal();
        this.saveToStorage();
        this.updateCartCount();
        this.showNotification('Item added to cart!');
    }

    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.updateTotal();
        this.saveToStorage();
        this.updateCartCount();
        this.updateCartDisplay();
    }

    updateQuantity(itemId, quantity) {
        const item = this.items.find(item => item.id === itemId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.updateTotal();
            this.saveToStorage();
            this.updateCartDisplay();
        }
    }

    updateTotal() {
        this.total = this.items.reduce((sum, item) => {
            const price = parseFloat(item.price.replace('$', '').replace(',', ''));
            return sum + (price * item.quantity);
        }, 0);
    }

    updateCartCount() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelector('.cart-count').textContent = count;
    }

    showCart() {
        this.updateCartDisplay();
        document.getElementById('cart-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    hideCart() {
        document.getElementById('cart-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    updateCartDisplay() {
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        
        if (this.items.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Your cart is empty</p>';
        } else {
            cartItems.innerHTML = this.items.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">${item.price}</div>
                        <div class="cart-item-quantity">
                            <button onclick="cart.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                            <span>${item.quantity}</span>
                            <button onclick="cart.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <button onclick="cart.removeItem('${item.id}')" style="background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remove</button>
                </div>
            `).join('');
        }
        
        cartTotal.textContent = `$${this.total.toFixed(2)}`;
    }

    showQuickView(coinCard) {
        const coinName = coinCard.querySelector('h3').textContent;
        const coinDescription = coinCard.querySelector('.coin-description').textContent;
        const coinPrice = coinCard.querySelector('.coin-price').textContent;
        const coinImage = coinCard.querySelector('img').src;
        const coinId = coinCard.dataset.id;

        const quickViewDetails = document.getElementById('quick-view-details');
        quickViewDetails.innerHTML = `
            <div style="padding: 30px;">
                <div style="display: flex; gap: 30px; margin-bottom: 30px;">
                    <img src="${coinImage}" alt="${coinName}" style="width: 200px; height: 200px; object-fit: cover; border-radius: 10px;">
                    <div>
                        <h2 style="margin-bottom: 15px; color: #2c3e50;">${coinName}</h2>
                        <p style="color: #666; line-height: 1.6; margin-bottom: 20px;">${coinDescription}</p>
                        <div style="font-size: 2rem; font-weight: 700; color: #f39c12; margin-bottom: 20px;">${coinPrice}</div>
                        <button onclick="cart.addItem({id: '${coinId}', name: '${coinName}', price: '${coinPrice}', image: '${coinImage}', quantity: 1})" class="btn btn-primary" style="width: 100%;">Add to Cart</button>
                    </div>
                </div>
                <div style="border-top: 1px solid #eee; padding-top: 20px;">
                    <h3 style="margin-bottom: 15px; color: #2c3e50;">Coin Details</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li style="margin-bottom: 10px;"><strong>Condition:</strong> Excellent</li>
                        <li style="margin-bottom: 10px;"><strong>Year:</strong> Historical</li>
                        <li style="margin-bottom: 10px;"><strong>Material:</strong> Precious Metal</li>
                        <li style="margin-bottom: 10px;"><strong>Origin:</strong> Various</li>
                    </ul>
                </div>
            </div>
        `;

        document.getElementById('quick-view-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    hideQuickView() {
        document.getElementById('quick-view-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    checkout() {
        if (this.items.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // In a real application, this would redirect to a payment processor
        alert('Thank you for your purchase! This would redirect to a secure payment page in a real application.');
        this.items = [];
        this.updateTotal();
        this.saveToStorage();
        this.updateCartCount();
        this.updateCartDisplay();
        this.hideCart();
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            z-index: 3000;
            animation: slideIn 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2000);
    }

    saveToStorage() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    loadFromStorage() {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            this.items = JSON.parse(savedCart);
            this.updateTotal();
        }
    }
}

// Mobile Navigation
function initMobileNav() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Lazy Loading for Images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Add CSS animations
function addAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .nav-menu.active {
            display: flex !important;
            position: absolute;
            top: 70px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 20px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    `;
    document.head.appendChild(style);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.cart = new ShoppingCart();
    initMobileNav();
    initSmoothScrolling();
    initLazyLoading();
    addAnimations();
}); 