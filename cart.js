// cart.js

// Function to update the cart count in the header
// Needs to be globally available or defined early
function updateCartCountDisplay() {
    try {
        // Safely get cart data, default to empty array
        const cart = JSON.parse(localStorage.getItem('cart') || '[]') || [];
        if (!Array.isArray(cart)) {
            console.error("Cart data in localStorage is not an array, resetting.");
            localStorage.setItem('cart', '[]'); // Reset if data is invalid
            cart = [];
        }
        // Calculate total quantity safely, defaulting quantity to 0 if missing
        const totalItems = cart.reduce((sum, item) => sum + (item && typeof item.quantity === 'number' ? item.quantity : 0), 0);
        const cartCountSpan = document.getElementById('cart-count');
        if (cartCountSpan) {
            cartCountSpan.textContent = totalItems;
        }
    } catch (error) {
        console.error("Error updating cart count display:", error);
        localStorage.setItem('cart', '[]'); // Reset cart on parsing error
        const cartCountSpan = document.getElementById('cart-count');
        if (cartCountSpan) {
            cartCountSpan.textContent = "0"; // Show 0 on error
        }
    }
}

// Main function to run when the cart page DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log("Cart page loaded. Attempting to display items."); // Debug log
    displayCartItems();
    updateCartCountDisplay(); // Ensure header count is correct

    // Add listener for the checkout button
    const checkoutButton = document.getElementById('checkout-button');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', handleFakeCheckout);
    } else {
        console.warn("Checkout button (ID: checkout-button) not found on this page."); // Debug log
    }
});

// Function to render cart items onto the page
function displayCartItems() {
    let cart = [];
    try {
        cart = JSON.parse(localStorage.getItem('cart') || '[]') || []; // Default to empty array
        console.log("Cart data loaded from localStorage:", cart); // Debug log: See what was loaded
        if (!Array.isArray(cart)) { // Validate if it's an array
             console.error("Cart data from localStorage is not an array:", cart);
             cart = []; // Default to empty if invalid
             localStorage.setItem('cart', '[]'); // Reset invalid storage
        }
    } catch (error) {
        console.error("Error parsing cart data from localStorage:", error);
        cart = []; // Default to empty cart on parsing error
        localStorage.setItem('cart', '[]'); // Reset invalid storage
    }

    // Get references to HTML elements needed for display
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutButton = document.getElementById('checkout-button');

    // Check if essential elements exist in the HTML
    if (!cartItemsList || !emptyCartMessage || !cartTotalPrice || !checkoutButton) {
        console.error("One or more required cart elements (IDs: cart-items-list, empty-cart-message, cart-total-price, checkout-button) are missing from the HTML.");
        // Attempt to show error to user if possible
        if (cartItemsList) cartItemsList.innerHTML = "<p class='error'>Error displaying cart: Page structure is incorrect.</p>";
        return; // Stop execution if elements are missing
    }

    let total = 0;
    cartItemsList.innerHTML = ''; // Clear previous items/loading message

    // Display items or empty message
    if (cart.length === 0) {
        console.log("Cart is empty, showing empty message."); // Debug log
        emptyCartMessage.style.display = 'block';   // Show "Your cart is empty."
        checkoutButton.style.display = 'none';    // Hide checkout button
        cartTotalPrice.textContent = '$0.00';       // Ensure total is zero
    } else {
        console.log(`Cart has ${cart.length} distinct item(s). Rendering...`); // Debug log
        emptyCartMessage.style.display = 'none';    // Hide "Your cart is empty."
        checkoutButton.style.display = 'block';   // Show checkout button

        // Loop through each item and create its HTML
        cart.forEach((item, index) => {
            // Validate essential item properties before rendering
            if (!item || typeof item.price !== 'number' || typeof item.quantity !== 'number' || !item.id || !item.name) {
                console.warn(`Skipping invalid cart item structure at index ${index}:`, item);
                return; // Skip rendering this item if it's malformed
            }

            const itemTotal = item.price * item.quantity;
            total += itemTotal; // Add to overall total

            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';

            // Generate HTML for the item using its properties safely
            itemElement.innerHTML = `
                <div class="cart-item-info">
                    <h3>${item.name || 'Unnamed Item'}</h3>
                    <span>From: ${item.restaurantName || 'Unknown Restaurant'}</span><br>
                    <span>Price: $${item.price.toFixed(2)}</span>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-decrease" data-item-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-increase" data-item-id="${item.id}">+</button>
                    <button class="remove-item" data-item-id="${item.id}">Remove</button>
                </div>
                <div class="cart-item-total">
                    $${itemTotal.toFixed(2)}
                </div>
            `;
            cartItemsList.appendChild(itemElement); // Add the item's HTML to the list container
        });

        // After all items are added, attach event listeners to their buttons
        addCartControlListeners();
    }

    // Display the final calculated total price
    cartTotalPrice.textContent = `$${total.toFixed(2)}`;
    console.log("Finished rendering cart. Displayed Total:", total.toFixed(2)); // Debug log
}

// Adds event listeners to all quantity and remove buttons currently in the DOM
function addCartControlListeners() {
    document.querySelectorAll('.quantity-decrease').forEach(button => {
        // Remove old listener before adding new one to prevent duplicates
        button.removeEventListener('click', handleDecreaseQuantity);
        button.addEventListener('click', handleDecreaseQuantity);
    });
    document.querySelectorAll('.quantity-increase').forEach(button => {
        button.removeEventListener('click', handleIncreaseQuantity);
        button.addEventListener('click', handleIncreaseQuantity);
    });
    document.querySelectorAll('.remove-item').forEach(button => {
        button.removeEventListener('click', handleRemoveItem);
        button.addEventListener('click', handleRemoveItem);
    });
    console.log("Attached listeners to cart control buttons."); // Debug log
}

// Wrapper functions to call changeQuantity/removeItem with correct parameters
function handleDecreaseQuantity(event) {
    if (event.target.dataset.itemId) {
        changeQuantity(event.target.dataset.itemId, -1);
    } else {
        console.error("Decrease button missing data-item-id", event.target);
    }
}
function handleIncreaseQuantity(event) {
     if (event.target.dataset.itemId) {
        changeQuantity(event.target.dataset.itemId, 1);
    } else {
         console.error("Increase button missing data-item-id", event.target);
    }
}
function handleRemoveItem(event) {
     if (event.target.dataset.itemId) {
        removeItem(event.target.dataset.itemId);
    } else {
         console.error("Remove button missing data-item-id", event.target);
    }
}

// Updates the quantity of an item in the cart (or removes it if quantity <= 0)
function changeQuantity(itemId, change) {
    console.log(`Attempting to change quantity for item ${itemId} by ${change}`); // Debug log
    let cart = [];
     try {
        cart = JSON.parse(localStorage.getItem('cart') || '[]') || [];
        if (!Array.isArray(cart)) cart = [];
    } catch { cart = []; }

    const itemIndex = cart.findIndex(item => item && item.id === itemId); // Find item safely

    if (itemIndex > -1) {
        cart[itemIndex].quantity += change; // Adjust quantity
        if (cart[itemIndex].quantity <= 0) {
            console.log(`Quantity for ${itemId} is ${cart[itemIndex].quantity}, removing item.`); // Debug log
            cart.splice(itemIndex, 1); // Remove item if quantity is 0 or less
        } else {
             console.log(`New quantity for ${itemId} is ${cart[itemIndex].quantity}.`); // Debug log
        }
        localStorage.setItem('cart', JSON.stringify(cart)); // Save updated cart
        displayCartItems(); // Re-render the cart list visually
        updateCartCountDisplay(); // Update header count
    } else {
        console.warn("Attempted to change quantity for item not found in cart:", itemId);
    }
}

// Removes an item completely from the cart
function removeItem(itemId) {
    console.log(`Attempting to remove item ${itemId}`); // Debug log
    let cart = [];
     try {
        cart = JSON.parse(localStorage.getItem('cart') || '[]') || [];
        if (!Array.isArray(cart)) cart = [];
    } catch { cart = []; }

    const initialLength = cart.length;
    cart = cart.filter(item => item && item.id !== itemId); // Keep only items that DON'T match the ID

    if (cart.length < initialLength) {
         console.log(`Item ${itemId} removed successfully.`); // Debug log
    } else {
         console.warn(`Attempted to remove item ${itemId}, but it was not found.`); // Debug log
    }

    localStorage.setItem('cart', JSON.stringify(cart)); // Save updated cart
    displayCartItems(); // Re-render the cart list visually
    updateCartCountDisplay(); // Update header count
}

// Simulates the checkout process
function handleFakeCheckout() {
    console.log("Checkout button clicked."); // Debug log
    let cart = [];
     try {
        cart = JSON.parse(localStorage.getItem('cart') || '[]') || [];
        if (!Array.isArray(cart)) cart = [];
    } catch { cart = []; }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        console.log("Checkout aborted: cart is empty."); // Debug log
        return;
    }

    const checkoutButton = document.getElementById('checkout-button');
    if(checkoutButton){
        checkoutButton.disabled = true;
        checkoutButton.textContent = 'Processing...';
        console.log("Checkout processing..."); // Debug log
    }

    // Simulate payment processing delay
    setTimeout(() => {
        console.log("Simulated payment successful. Clearing cart and redirecting."); // Debug log
        localStorage.removeItem('cart'); // Clear the cart
        updateCartCountDisplay(); // Update header count to 0
        window.location.href = 'thankyou.html'; // Redirect
    }, 2000); // 2-second delay
}