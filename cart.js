// Function to retrieve the cart from local storage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Function to save the cart to local storage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to calculate the total price of all items in the cart
function calculateTotal(cart) {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 250; // Fixed shipping fee
    return { subtotal, total: subtotal + shipping };
}

// Function to render the cart items on the page
function renderCart() {
    const cart = getCart();
    const cartContainer = document.getElementById('cart-items-container');
    const emptyMessage = document.getElementById('empty-cart-message');

    // Clear previous items
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
    } else {
        emptyMessage.style.display = 'none';

        cart.forEach(item => {
            const itemHTML = `
                <div class="cart-item" data-id="${item.id}">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="item-details">
                        <h3>${item.name}</h3>
                        <p>Rs. ${item.price.toLocaleString()}</p>
                    </div>
                    <div class="item-actions">
                        <div class="quantity-control">
                            <button class="decrease-qty-btn">-</button>
                            <span>${item.quantity}</span>
                            <button class="increase-qty-btn">+</button>
                        </div>
                        <button class="remove-btn">Remove</button>
                    </div>
                </div>
            `;
            cartContainer.innerHTML += itemHTML;
        });

        updateCartSummary();
    }
}

// Function to update the cart summary (subtotal and total)
function updateCartSummary() {
    const cart = getCart();
    const { subtotal, total } = calculateTotal(cart);

    document.getElementById('cart-subtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
    document.getElementById('cart-total').textContent = `Rs. ${total.toLocaleString()}`;
}

// Function to handle quantity changes
function handleQuantityChange(event) {
    const button = event.target;
    const parent = button.closest('.cart-item');
    const productId = parseInt(parent.dataset.id);
    let cart = getCart();

    const item = cart.find(i => i.id === productId);

    if (item) {
        if (button.textContent === '+') {
            item.quantity++;
        } else if (button.textContent === '-' && item.quantity > 1) {
            item.quantity--;
        }
        saveCart(cart);
        renderCart();
    }
}

// Function to handle item removal
function handleRemoveItem(event) {
    const button = event.target;
    if (button.classList.contains('remove-btn')) {
        const parent = button.closest('.cart-item');
        const productId = parseInt(parent.dataset.id);
        let cart = getCart();

        cart = cart.filter(item => item.id !== productId);

        saveCart(cart);
        renderCart();
    }
}

// Main function to run on page load
document.addEventListener('DOMContentLoaded', () => {
    renderCart();

    const cartContainer = document.getElementById('cart-items-container');
    cartContainer.addEventListener('click', (event) => {
        if (event.target.classList.contains('increase-qty-btn') || event.target.classList.contains('decrease-qty-btn')) {
            handleQuantityChange(event);
        } else if (event.target.classList.contains('remove-btn')) {
            handleRemoveItem(event);
        }
    });
});