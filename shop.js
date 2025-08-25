// A simple data array representing your products
// In a real application, this would come from an API or database.
const products = [
    { id: 1, name: "Classic Men's Kurta", price: 3950, image: "men1.webp" },
    { id: 2, name: "Embroidered Lawn Suit", price: 5499, image: "clothes2.jpg" },
    { id: 3, name: "Kids' Formal Frock", price: 2800, image: "kid1.webp" },
    { id: 4, name: "Urban Casual Shirt", price: 2500, image: "men2.jpg" },
    { id: 5, name: "Elegant Evening Gown", price: 8500, image: "clothes1.webp" },
    { id: 6, name: "Kid's Formal Dress", price: 2100, image: "kid2.jpg" },
    { id: 7, name: "Men's Plaid Flannel Shirt", price: 2900, image: "men3.webp" },
    { id: 8, name: "Floral Summer Dress", price: 3800, image: "clothes3.jpeg" },
    { id: 9, name: "Kids' Casual Pants", price: 1500, image: "kid3.webp" },
    { id: 10, name: "Classic Denim Jacket", price: 6200, image: "men4.jfif" },
    { id: 11, name: "Bohemian Maxi Dress", price: 4500, image: "women4.jfif" },
    { id: 12, name: "Kids' Casual Kurta", price: 2200, image: "kids4.jfif" },
];

// Function to get the cart from local storage, or an empty array if it doesn't exist
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Function to save the cart to local storage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Function to add a product to the cart
function addToCart(productId) {
    let cart = getCart();
    const product = products.find(p => p.id === productId);

    if (product) {
        // Check if the product is already in the cart
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            // If it exists, increment the quantity
            existingItem.quantity++;
        } else {
            // If it's a new item, add it to the cart with a quantity of 1
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        saveCart(cart);
        alert(`${product.name} added to cart!`);
        console.log('Current cart:', cart);
    }
}

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Find all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    // Loop through each button and add an event listener
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Get the product ID from the data-id attribute
            const productId = parseInt(event.target.dataset.id);
            // Call the addToCart function with the product ID
            addToCart(productId);
        });
    });
});