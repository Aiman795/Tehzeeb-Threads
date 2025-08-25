// Function to retrieve the cart from local storage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Function to calculate the total price of all items
function calculateTotal(cart) {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = 250;
    return { subtotal, total: subtotal + shipping };
}

// Function to render the order summary
function renderOrderSummary() {
    const cart = getCart();
    const orderItemsList = document.getElementById('order-items-list');
    
    // Clear previous summary
    orderItemsList.innerHTML = '';

    if (cart.length === 0) {
        orderItemsList.innerHTML = `<p style="text-align:center; color: var(--text-color-light);">Your cart is empty.</p>`;
        document.querySelector('.checkout-summary').style.display = 'none';
        document.querySelector('.place-order-btn').disabled = true;
    } else {
        cart.forEach(item => {
            const itemHTML = `
                <div class="order-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="order-item-details">
                        <p class="item-name">${item.name} x ${item.quantity}</p>
                        <p class="item-price">Rs. ${(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                </div>
            `;
            orderItemsList.innerHTML += itemHTML;
        });

        const { subtotal, total } = calculateTotal(cart);
        document.getElementById('summary-subtotal').textContent = `Rs. ${subtotal.toLocaleString()}`;
        document.getElementById('summary-total').textContent = `Rs. ${total.toLocaleString()}`;
    }
}

// Function to handle form submission
function handleFormSubmission(event) {
    event.preventDefault(); // Prevents the form from submitting in the traditional way

    const cart = getCart();
    if (cart.length === 0) {
        alert("Your cart is empty. Please add items before checking out.");
        return;
    }

    // Get form data (for demonstration purposes)
    const formData = new FormData(event.target);
    const orderDetails = Object.fromEntries(formData.entries());
    orderDetails.items = cart;
    orderDetails.total = calculateTotal(cart).total;

    console.log("Order placed:", orderDetails);

    // Clear the cart after successful order
    localStorage.removeItem('cart');

    // Display a confirmation message
    alert("Your order has been placed successfully! Thank you for your purchase.");

    // Redirect to the home page or a thank you page
    window.location.href = 'index.html';
}

// Main function to run on page load
document.addEventListener('DOMContentLoaded', () => {
    renderOrderSummary();

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleFormSubmission);
    }
});