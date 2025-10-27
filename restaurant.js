// restaurant.js

// Function to update the cart count in the header
// Needs to be defined globally or made available early
function updateCartCountDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    // Calculate total quantity by summing up item quantities
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountSpan = document.getElementById('cart-count');
    if (cartCountSpan) {
        cartCountSpan.textContent = totalItems;
    }
}


document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Get Restaurant ID from URL ---
    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = urlParams.get('id'); // e.g., "tonys-pizza-palace"

    // Get references to HTML elements
    const restaurantNameEl = document.getElementById('restaurant-name');
    const menuItemsEl = document.getElementById('menu-items');
    const restaurantImageEl = document.getElementById('restaurant-image');
    const restaurantCuisineEl = document.getElementById('restaurant-cuisine');
    const restaurantRatingEl = document.getElementById('restaurant-rating');
    const restaurantDeliveryTimeEl = document.getElementById('restaurant-delivery-time');


    if (!restaurantId) {
        if (restaurantNameEl) restaurantNameEl.textContent = 'Restaurant not found!';
        if (menuItemsEl) menuItemsEl.innerHTML = '<p>No restaurant ID provided in the URL.</p>';
        return;
    }

    // --- 2. Sample Data (Add data for ALL your restaurant IDs here!) ---
    // --- 2. Sample Data (Add data for ALL your restaurant IDs here!) ---
    const restaurantData = {
        'tonys-pizza-palace': {
            name: "Tony's Pizza Palace",
            cuisine: "Pizza, Italian",
            rating: "⭐ 4.5",
            deliveryTime: "30-40 min",
            imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGl6emF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                { name: "Margherita Pizza", description: "Classic tomato, mozzarella, basil", price: "$12.99" },
                { name: "Pepperoni Pizza", description: "Loaded with pepperoni and cheese", price: "$14.99" },
                { name: "Garlic Knots", description: "Served with marinara sauce", price: "$6.99" },
                { name: "Caesar Salad", description: "Romaine, croutons, parmesan", price: "$8.99" }
            ]
        },
        'burger-barn': {
            name: "Burger Barn",
            cuisine: "Burgers, American, Fast Food",
            rating: "⭐ 4.2",
            deliveryTime: "25-35 min",
            imageUrl: "https://images.unsplash.com/photo-1550547660-d9450f859349?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YnVyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            menu: [
                { name: "Classic Cheeseburger", description: "Beef patty, cheese, lettuce, tomato", price: "$10.99" },
                { name: "Bacon Burger", description: "Beef patty, bacon, cheese", price: "$12.99" },
                { name: "Fries", description: "Crispy golden fries", price: "$3.99" },
                { name: "Onion Rings", description: "Battered and fried", price: "$4.99" }
            ]
        },
        'sakura-sushi': {
             name: "Sakura Sushi",
             cuisine: "Sushi, Japanese",
             rating: "⭐ 4.8",
             deliveryTime: "40-50 min",
             imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2h1c2hpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            menu: [
                { name: "California Roll", description: "Crab, avocado, cucumber", price: "$8.50" },
                { name: "Spicy Tuna Roll", description: "Tuna, spicy mayo", price: "$9.00" },
                { name: "Salmon Nigiri", description: "2 pieces", price: "$6.00" },
                { name: "Miso Soup", description: "Traditional Japanese soup", price: "$3.00" }
            ]
        },
        'the-pasta-project': {
            name: "The Pasta Project",
            cuisine: "Pasta, Italian",
            rating: "⭐ 4.6",
            deliveryTime: "35-45 min",
            imageUrl: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Spaghetti Bolognese", description: "Classic meat sauce pasta", price: "$15.50" },
                 { name: "Fettuccine Alfredo", description: "Creamy parmesan sauce", price: "$14.00" },
                 { name: "Pesto Penne", description: "Basil pesto, cherry tomatoes", price: "$13.50" },
                 { name: "Tiramisu", description: "Classic Italian dessert", price: "$7.00" }
            ]
        },
        'green-leaf-salads': {
            name: "Green Leaf Salads",
            cuisine: "Salads, Healthy",
            rating: "⭐ 4.7",
            deliveryTime: "20-30 min",
            imageUrl: "https://plus.unsplash.com/premium_photo-1690561082636-06237f98bfab?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JlZWslMjBzYWxhZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                { name: "Greek Salad", description: "Feta, olives, cucumber, tomatoes", price: "$11.00" },
                { name: "Chicken Caesar Salad", description: "Grilled chicken, romaine, parmesan", price: "$13.00" },
                { name: "Quinoa Bowl", description: "Mixed greens, quinoa, avocado", price: "$12.50" },
                { name: "Tomato Soup", description: "Creamy tomato soup", price: "$5.50" }
            ]
        },
        'sweet-tooth-confections': {
            name: "Sweet Tooth Confections",
            cuisine: "Desserts, Bakery",
            rating: "⭐ 4.9",
            deliveryTime: "30-40 min",
            imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2hvY29sYXRlJTIwY2FrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
            menu: [
                 { name: "Chocolate Lava Cake", description: "Warm molten chocolate center", price: "$8.00" },
                 { name: "New York Cheesecake", description: "Classic rich cheesecake slice", price: "$7.50" },
                 { name: "Macarons", description: "Assortment of 3 flavors", price: "$5.00" },
                 { name: "Red Velvet Cupcake", description: "Cream cheese frosting", price: "$4.00" }
            ]
        },
        'firehouse-pizzeria': {
            name: "Firehouse Pizzeria",
            cuisine: "Pizza, Wings",
            rating: "⭐ 4.3",
            deliveryTime: "35-45 min",
            imageUrl: "https://images.unsplash.com/photo-1571757392712-7c1052de7ce5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGl6emVyaWF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                { name: "Supreme Pizza", description: "Pepperoni, sausage, veggies, olives", price: "$17.99" },
                { name: "BBQ Chicken Pizza", description: "BBQ sauce, chicken, red onions", price: "$16.99" },
                { name: "Buffalo Wings (6pcs)", description: "Spicy buffalo sauce, ranch dip", price: "$9.99" },
                { name: "Mozzarella Sticks", description: "Served with marinara", price: "$7.99" }
            ]
        },
        'grill-masters': {
            name: "Grill Masters",
            cuisine: "Burgers, American",
            rating: "⭐ 4.4",
            deliveryTime: "30-40 min",
            imageUrl: "https://images.unsplash.com/photo-1606149059549-6042addafc5a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Y2hpY2tlbiUyMGJ1cmdlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                { name: "Grilled Chicken Burger", description: "Grilled chicken breast, lettuce, mayo", price: "$11.50" },
                { name: "Double Cheeseburger", description: "Two beef patties, double cheese", price: "$13.99" },
                { name: "Pulled Pork Sandwich", description: "Slow-cooked pork, BBQ sauce", price: "$12.50" },
                { name: "Sweet Potato Fries", description: "Crispy sweet potato fries", price: "$4.50" }
            ]
        },
        'tokyo-bites': {
            name: "Tokyo Bites",
            cuisine: "Sushi, Japanese",
            rating: "⭐ 4.5",
            deliveryTime: "45-55 min",
            imageUrl: "https://images.unsplash.com/photo-1615361200098-9e630ec29b4e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2h1c2hpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Dragon Roll", description: "Eel, avocado, cucumber", price: "$13.00" },
                 { name: "Tuna Nigiri", description: "2 pieces", price: "$6.50" },
                 { name: "Edamame", description: "Steamed soybeans, sea salt", price: "$4.00" },
                 { name: "Seaweed Salad", description: "Marinated seaweed", price: "$5.00" }
            ]
        },
        'nonnas-kitchen': {
            name: "Nonna's Kitchen",
            cuisine: "Pasta, Homeland", // Assuming 'Homeland' means traditional/home-style Italian
            rating: "⭐ 4.7",
            deliveryTime: "40-50 min",
            imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Lasagna", description: "Layered pasta, meat sauce, cheese", price: "$16.00" },
                 { name: "Ravioli", description: "Cheese-filled pasta, tomato sauce", price: "$14.50" },
                 { name: "Minestrone Soup", description: "Hearty vegetable soup", price: "$6.00" },
                 { name: "Bruschetta", description: "Toasted bread, tomatoes, basil", price: "$7.50" }
            ]
        },
        'crisp-and-fresh': {
            name: "Crisp & Fresh",
            cuisine: "Salads, Soups, Healthy",
            rating: "⭐ 4.3",
            deliveryTime: "25-35 min",
            imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2Flc2FyJTIwc2FsYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
            menu: [
                { name: "Cobb Salad", description: "Chicken, bacon, egg, avocado, blue cheese", price: "$14.00" },
                { name: "Lentil Soup", description: "Hearty lentil soup", price: "$6.50" },
                { name: "Tuna Salad Sandwich", description: "Tuna salad on whole wheat", price: "$9.00" },
                { name: "Fruit Cup", description: "Seasonal fresh fruit", price: "$4.50" }
            ]
        },
        'the-ice-cream-shop': {
            name: "The Ice Cream Shop",
            cuisine: "Desserts, Ice Cream",
            rating: "⭐ 4.8",
            deliveryTime: "15-25 min",
            imageUrl: "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aWNlJTIwY3JlYW18ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
            menu: [
                 { name: "Chocolate Fudge Sundae", description: "Vanilla ice cream, hot fudge, whipped cream", price: "$7.00" },
                 { name: "Strawberry Scoop (Single)", description: "Creamy strawberry ice cream", price: "$3.50" },
                 { name: "Banana Split", description: "Classic banana split", price: "$8.50" },
                 { name: "Milkshake (Vanilla)", description: "Thick vanilla milkshake", price: "$5.50" }
            ]
        },
        'pizza-pronto': {
            name: "Pizza Pronto",
            cuisine: "Pizza, Fast Food",
            rating: "⭐ 4.1",
            deliveryTime: "25-35 min",
            imageUrl: "https://images.unsplash.com/photo-1664309641932-0e03e0771b97?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1hcmdhcml0YSUyMHBpenphfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Cheese Pizza (Slice)", description: "Simple cheese pizza slice", price: "$3.00" },
                 { name: "Veggie Pizza (Medium)", description: "Peppers, onions, mushrooms, olives", price: "$15.00" },
                 { name: "Meat Lover's Pizza (Large)", description: "Pepperoni, sausage, ham, bacon", price: "$20.00" },
                 { name: "Soda (Can)", description: "Choice of Coke, Pepsi, Sprite", price: "$1.50" }
            ]
        },
        'the-good-burger': {
            name: "The Good Burger",
            cuisine: "Burgers, Vegan",
            rating: "⭐ 4.6",
            deliveryTime: "30-40 min",
            imageUrl: "https://images.unsplash.com/photo-1626414375186-12406f7e95f1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dmVnZ2llJTIwYnVyZ2VyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Classic Veggie Burger", description: "Plant-based patty, lettuce, tomato", price: "$11.00" },
                 { name: "Beyond Burger", description: "Beyond Meat patty, vegan cheese", price: "$14.00" },
                 { name: "Black Bean Burger", description: "Spicy black bean patty, avocado", price: "$11.50" },
                 { name: "Vegan Fries", description: "Cooked in vegetable oil", price: "$4.00" }
            ]
        },
        'kyoto-lounge': {
            name: "Kyoto Lounge",
            cuisine: "Sushi, Japanese, Fusion",
            rating: "⭐ 4.7",
            deliveryTime: "50-60 min",
            imageUrl: "https://plus.unsplash.com/premium_photo-1668143358351-b20146dbcc02?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2h1c2hpfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Rainbow Roll", description: "Assorted fish over California roll", price: "$14.00" },
                 { name: "Sashimi Deluxe", description: "Chef's choice of assorted sashimi", price: "$25.00" },
                 { name: "Teriyaki Chicken Bowl", description: "Grilled chicken, rice, teriyaki sauce", price: "$13.00" },
                 { name: "Gyoza (Pork)", description: "Pan-fried dumplings", price: "$7.00" }
            ]
        },
        'little-italy': {
            name: "Little Italy",
            cuisine: "Pasta, Pizza, Italian",
            rating: "⭐ 4.5",
            deliveryTime: "40-50 min",
            imageUrl: "https://plus.unsplash.com/premium_photo-1664472619078-9db415ebef44?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Chicken Parmesan", description: "Breaded chicken, marinara, mozzarella", price: "$17.00" },
                 { name: "Margherita Pizza (Small)", description: "Tomato, mozzarella, basil", price: "$11.00" },
                 { name: "Caprese Salad", description: "Tomatoes, mozzarella, basil, balsamic", price: "$9.00" },
                 { name: "Cannoli", description: "Sweet ricotta filling", price: "$6.00" }
            ]
        },
        'salad-day': {
            name: "Salad Day",
            cuisine: "Salads, Healthy, Vegan",
            rating: "⭐ 4.4",
            deliveryTime: "30-40 min",
            imageUrl: "https://plus.unsplash.com/premium_photo-1673590981774-d9f534e0c617?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2FsYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900",
            menu: [
                 { name: "Build Your Own Salad", description: "Choose your greens, toppings, dressing", price: "$10.00+" },
                 { name: "Vegan Caesar Salad", description: "Kale, chickpeas, vegan dressing", price: "$12.00" },
                 { name: "Hummus & Veggie Wrap", description: "Hummus, cucumber, carrots, peppers", price: "$9.50" },
                 { name: "Green Smoothie", description: "Spinach, kale, apple, banana", price: "$7.00" }
            ]
        },
        'cupcake-corner': {
            name: "Cupcake Corner",
            cuisine: "Desserts, Bakery, Coffee",
            rating: "⭐ 4.7",
            deliveryTime: "25-35 min",
            imageUrl: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y3VwY2FrZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
            menu: [
                 { name: "Vanilla Cupcake", description: "Classic vanilla with buttercream", price: "$3.75" },
                 { name: "Chocolate Cupcake", description: "Rich chocolate cake and frosting", price: "$3.75" },
                 { name: "Carrot Cake Slice", description: "With cream cheese frosting", price: "$5.00" },
                 { name: "Latte", description: "Espresso with steamed milk", price: "$4.50" }
            ]
        }
    }; // End of restaurantData object

    // --- 3. Find the data for the current restaurant ---
    const currentRestaurant = restaurantData[restaurantId];

    // --- 4. Display the data ---
    if (currentRestaurant) {
        if (restaurantImageEl) {
             restaurantImageEl.src = currentRestaurant.imageUrl;
             restaurantImageEl.alt = currentRestaurant.name;
        }
        if (restaurantNameEl) restaurantNameEl.textContent = currentRestaurant.name;
        if (restaurantCuisineEl) restaurantCuisineEl.textContent = currentRestaurant.cuisine;
        if (restaurantRatingEl) restaurantRatingEl.textContent = currentRestaurant.rating;
        if (restaurantDeliveryTimeEl) restaurantDeliveryTimeEl.textContent = currentRestaurant.deliveryTime;

        // Populate menu items
        if (menuItemsEl) {
             menuItemsEl.innerHTML = ''; // Clear "Loading..."

            if (currentRestaurant.menu && currentRestaurant.menu.length > 0) {
                currentRestaurant.menu.forEach(item => {
                    const menuItemDiv = document.createElement('div');
                    menuItemDiv.className = 'menu-item';

                    menuItemDiv.innerHTML = `
                        <div class="menu-item-info">
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                        </div>
                        <div class="menu-item-price">${item.price}</div>
                        <div class="menu-item-add">
                            <button class="add-to-cart-btn"
                                    data-item-name="${item.name}"
                                    data-item-price="${item.price}"
                                    data-restaurant-id="${restaurantId}"
                                    data-restaurant-name="${currentRestaurant.name}">
                                Add
                            </button>
                        </div>
                    `;
                    menuItemsEl.appendChild(menuItemDiv);
                });

                // Add event listeners AFTER creating buttons
                addCartButtonListeners();

            } else {
                menuItemsEl.innerHTML = '<p>Menu information is currently unavailable.</p>';
            }
        }

    } else {
        // Handle case where ID exists but no data is found
        if (restaurantNameEl) restaurantNameEl.textContent = 'Restaurant Details Not Found';
        if (restaurantImageEl) restaurantImageEl.style.display = 'none';
        if (menuItemsEl) menuItemsEl.innerHTML = `<p>Sorry, we couldn't find details for restaurant ID: ${restaurantId}.</p>`;
    }

    // Update cart count display on page load
    updateCartCountDisplay();
});

// Function to handle adding items
function handleAddToCart(event) {
    const button = event.target;
    const itemName = button.dataset.itemName;
    const itemPrice = button.dataset.itemPrice;
    const restaurantId = button.dataset.restaurantId;
    const restaurantName = button.dataset.restaurantName;

    // Basic price parsing
    const priceValue = parseFloat(itemPrice.replace(/[^0-9.]/g, ''));
    if (isNaN(priceValue)) {
        console.error("Could not parse price:", itemPrice);
        return; // Don't add item if price is invalid
    }


    const cartItem = {
        id: `${restaurantId}-${itemName.replace(/\s+/g, '-')}`, // Unique ID
        name: itemName,
        price: priceValue,
        restaurantName: restaurantName,
        quantity: 1
    };

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItemIndex = cart.findIndex(item => item.id === cartItem.id);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += 1;
    } else {
        cart.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    console.log('Cart updated:', cart);
    alert(`${itemName} added to cart!`);
    updateCartCountDisplay();
}

// Function to add listeners to buttons
function addCartButtonListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        // Remove existing listener to prevent duplicates if called multiple times
        button.removeEventListener('click', handleAddToCart);
        // Add the listener
        button.addEventListener('click', handleAddToCart);
    });
}

// Make sure updateCartCountDisplay is called when any page loads
// This might already be in index.js, but adding it here ensures it works
// if restaurant.js loads independently or first.
document.addEventListener('DOMContentLoaded', updateCartCountDisplay);