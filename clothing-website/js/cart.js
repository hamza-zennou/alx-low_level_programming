// Product database
const products = {
    1: { id: 1, name: 'Classic Denim Jacket', price: 89.99, category: 'Men', emoji: '👔' },
    2: { id: 2, name: 'Summer Floral Dress', price: 79.99, category: 'Women', emoji: '👗' },
    3: { id: 3, name: 'Premium Sneakers', price: 129.99, category: 'Accessories', emoji: '👟' },
    4: { id: 4, name: 'Cotton T-Shirt', price: 29.99, category: 'Men', emoji: '👕' },
    5: { id: 5, name: 'Elegant Blouse', price: 59.99, category: 'Women', emoji: '👚' },
    6: { id: 6, name: 'Leather Handbag', price: 149.99, category: 'Accessories', emoji: '👜' },
    7: { id: 7, name: 'Slim Fit Jeans', price: 69.99, category: 'Men', emoji: '👖' },
    8: { id: 8, name: 'High Heel Shoes', price: 99.99, category: 'Women', emoji: '👠' },
    9: { id: 9, name: 'Classic Watch', price: 199.99, category: 'Accessories', emoji: '⌚' },
    10: { id: 10, name: 'Winter Coat', price: 159.99, category: 'Men', emoji: '🧥' },
    11: { id: 11, name: 'Silk Kimono', price: 119.99, category: 'Women', emoji: '👘' },
    12: { id: 12, name: 'Designer Sunglasses', price: 89.99, category: 'Accessories', emoji: '🕶️' }
};

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
}

// Add item to cart
function addToCart(productId) {
    const cart = getCart();
    const product = products[productId];
    
    if (!product) {
        console.error('Product not found');
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            category: product.category,
            emoji: product.emoji,
            quantity: 1
        });
    }
    
    saveCart(cart);
    showNotification('Item added to cart!');
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    displayCart();
}

// Update item quantity
function updateQuantity(productId, change) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart(cart);
            displayCart();
        }
    }
}

// Display cart items
function displayCart() {
    const cart = getCart();
    const cartContent = document.getElementById('cart-content');
    const emptyCart = document.getElementById('empty-cart');
    
    if (!cartContent) return;
    
    if (cart.length === 0) {
        cartContent.innerHTML = '';
        if (emptyCart) emptyCart.style.display = 'block';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    
    let subtotal = 0;
    
    let html = '<div class="cart-items">';
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        html += `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    html += `
        <div class="cart-summary">
            <div class="summary-row">
                <span>Subtotal:</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Tax (8%):</span>
                <span>$${tax.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total:</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            <button class="btn btn-primary checkout-btn" onclick="checkout()">Proceed to Checkout</button>
        </div>
    `;
    
    cartContent.innerHTML = html;
}

// Checkout function
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert('Thank you for your order! This is a demo, so no actual payment will be processed.');
    localStorage.removeItem('cart');
    updateCartCount();
    window.location.href = 'index.html';
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #2c3e50;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);