// --- 1. Google Maps & Location Modal ---
let map;
let marker;
let geocoder;
const modal = document.getElementById('location-modal');
const locationTextSpan = document.getElementById('current-location-text');
const addressInput = document.getElementById('address-input');
const confirmBtn = document.getElementById('confirm-location-btn');

// --- Modal Functions ---
const locationTrigger = document.getElementById('location');
if (locationTrigger) {
    locationTrigger.onclick = openModal;
}

function openModal() {
    if (modal) {
        modal.style.display = "block";
        if (map) {
            google.maps.event.trigger(map, 'resize');
            map.setCenter(marker ? marker.getPosition() : { lat: 20.5937, lng: 78.9629 });
        }
    }
}

function closeModal() {
    if (modal) {
        modal.style.display = "none";
    }
}

window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// --- Google Maps Initialization ---
function initMap() {
    if (!document.getElementById('map-container')) {
        return;
    }
    const initialLocation = { lat: 20.5937, lng: 78.9629 };
    geocoder = new google.maps.Geocoder();
    map = new google.maps.Map(document.getElementById('map-container'), { center: initialLocation, zoom: 5 });
    marker = new google.maps.Marker({ position: initialLocation, map: map, draggable: true });
    map.addListener('click', (e) => { placeMarker(e.latLng, map); });
    marker.addListener('dragend', (e) => { getAddressFromCoordinates(e.latLng); });
    const autocomplete = new google.maps.places.Autocomplete(addressInput);
    autocomplete.bindTo('bounds', map);
    autocomplete.addListener('place_changed', () => {
        const place = autocomplete.getPlace();
        if (!place.geometry) return;
        if (place.geometry.viewport) { map.fitBounds(place.geometry.viewport); } else { map.setCenter(place.geometry.location); map.setZoom(17); }
        placeMarker(place.geometry.location, map);
        if (addressInput) { addressInput.value = place.formatted_address; }
    });
    if (confirmBtn) { confirmBtn.onclick = confirmLocation; }
}

function placeMarker(location, map) {
    marker.setPosition(location);
    map.setCenter(location);
    getAddressFromCoordinates(location);
}

function getAddressFromCoordinates(latLng) {
    geocoder.geocode({ 'location': latLng }, (results, status) => {
        if (status === 'OK' && results[0]) {
            if (addressInput) { addressInput.value = results[0].formatted_address; }
        } else {
            if (addressInput) { addressInput.value = 'Location not found'; }
        }
    });
}

function confirmLocation() {
    const address = addressInput.value;
    if (address && locationTextSpan) {
        locationTextSpan.textContent = address.substring(0, 30) + (address.length > 30 ? '...' : '');
        closeModal();
        console.log("New location confirmed:", address, marker.getPosition().toJSON());
    } else {
        alert("Please select a valid location.");
    }
}

// --- 2. Forgot Password Logic ---
document.addEventListener("DOMContentLoaded", function() {
    const requestForm = document.getElementById('requestOtpForm');
    const verifyForm = document.getElementById('verifyOtpForm');
    if (!requestForm || !verifyForm) { return; }
    const sendOtpBtn = document.getElementById('sendOtpBtn');
    const verifyBtn = document.getElementById('verifyBtn');
    const requestError = document.getElementById('requestError');
    const verifyError = document.getElementById('verifyError');
    let currentUsername = '';
    requestForm.addEventListener('submit', function(event) {
        event.preventDefault(); requestError.textContent = '';
        const username = document.getElementById('username').value;
        const phone = document.getElementById('phone').value;
        if (!username || !phone) { requestError.textContent = 'Please fill in all fields.'; return; }
        currentUsername = username;
        console.log(`Simulating API call to /send-otp with:`, { username, phone });
        sendOtpBtn.textContent = 'Sending...'; sendOtpBtn.disabled = true;
        setTimeout(() => { console.log('Simulation: OTP sent successfully.'); requestForm.classList.add('hidden'); verifyForm.classList.remove('hidden'); }, 2000);
    });
    verifyForm.addEventListener('submit', function(event) {
        event.preventDefault(); verifyError.textContent = '';
        const otp = document.getElementById('otp').value;
        const newPassword = document.getElementById('newPassword').value;
        if (!otp || !newPassword) { verifyError.textContent = 'Please fill in all fields.'; return; }
        console.log(`Simulating API call to /reset-password with:`, { username: currentUsername, otp, newPassword });
        verifyBtn.textContent = 'Verifying...'; verifyBtn.disabled = true;
        setTimeout(() => { console.log('Simulation: Password reset successfully.'); alert('Password has been reset successfully!'); window.location.href = 'login.html'; }, 2000);
    });
});

// --- 3. Create Account Logic ---
document.addEventListener("DOMContentLoaded", function() {
    const createForm = document.getElementById('createAccountForm');
    if (!createForm) { return; }
    const createBtn = document.getElementById('createBtn');
    const errorMessage = document.getElementById('errorMessage');
    createForm.addEventListener('submit', function(event) {
        event.preventDefault(); errorMessage.textContent = '';
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        if (!username || !email || !password || !confirmPassword) { errorMessage.textContent = 'Please fill in all fields.'; return; }
        if (password !== confirmPassword) { errorMessage.textContent = 'Passwords do not match.'; return; }
        if (password.length < 8) { errorMessage.textContent = 'Password must be at least 8 characters long.'; return; }
        createBtn.textContent = 'Creating...'; createBtn.disabled = true;
        const userData = { username: username, email: email, password: password };
        fetch('http://localhost:8080/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData) })
            .then(response => { if (response.ok) { return response.text(); } else { return response.text().then(text => { throw new Error(text || 'An unknown error occurred.'); }); } })
            .then(successMessage => { console.log(successMessage); alert('Account created successfully! Please log in.'); window.location.href = 'login.html'; })
            .catch(error => { console.error('Registration failed:', error); errorMessage.textContent = error.message; createBtn.textContent = 'Create Account'; createBtn.disabled = false; });
    });
});

// --- 4. Restaurant Filtering Logic (RESTORED for hard-coded HTML) ---
document.addEventListener("DOMContentLoaded", function() {
    const filterContainer = document.querySelector(".Filter");
    const restaurantCards = document.querySelectorAll(".restaurant-card"); // Selects the hard-coded cards

    if (!filterContainer || !restaurantCards) {
        return; // Only run on index.html
    }

    filterContainer.addEventListener("click", function(event) {
        if (event.target.tagName === "BUTTON") {
            const category = event.target.id;
            restaurantCards.forEach(card => {
                const cardCategory = card.dataset.category;
                if (category === "All" || cardCategory === category) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }
    });
});

// --- 5. Login/Logout State Management ---
function checkLoginState() {
    const loginLink = document.getElementById('login-trigger');
    const logoutButton = document.getElementById('logout-button');
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');
    if (!loginLink || !logoutButton) { return; }
    if (token && username) {
        loginLink.style.display = 'none';
        logoutButton.style.display = 'block';
        logoutButton.textContent = `Logout (${username})`;
    } else {
        loginLink.style.display = 'block';
        logoutButton.style.display = 'none';
        logoutButton.textContent = 'Logout';
    }
}

function logoutUser() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    alert('You have been logged out.');
    checkLoginState();
    window.location.href = 'index.html';
}
document.addEventListener("DOMContentLoaded", checkLoginState);

// --- 6. REAL Login Logic ---
document.addEventListener("DOMContentLoaded", function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        let errorMessage = document.getElementById('loginError');
        if (!errorMessage) {
            errorMessage = document.createElement('p'); errorMessage.id = 'loginError'; errorMessage.className = 'message error'; loginForm.appendChild(errorMessage);
        }
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault(); errorMessage.textContent = '';
            const username = document.getElementById('username').value;
            const password = document.getElementById('pass').value;
            if (!username || !password) { errorMessage.textContent = 'Please enter username and password.'; return; }
            const loginData = { username: username, password: password };
            fetch('http://localhost:8080/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(loginData) })
                .then(response => { if (response.ok) { return response.json(); } else { return response.text().then(text => { throw new Error(text || 'Login failed!'); }); } })
                .then(data => { localStorage.setItem('token', data.token); localStorage.setItem('username', data.username); window.location.href = 'index.html'; })
                .catch(error => { console.error('Login failed:', error); errorMessage.textContent = error.message; });
        });
    }
});

// --- 8. Add Restaurant Form Logic (Keep this if you still have admin.html) ---
document.addEventListener("DOMContentLoaded", function() {
    const addRestaurantForm = document.getElementById('addRestaurantForm');
    const formMessage = document.getElementById('formMessage');
    if (!addRestaurantForm || !formMessage) { return; }
    addRestaurantForm.addEventListener('submit', function(event) {
        event.preventDefault(); formMessage.textContent = ''; formMessage.className = 'message';
        const token = localStorage.getItem('token');
        if (!token) { formMessage.textContent = 'Error: You must be logged in to add a restaurant.'; formMessage.classList.add('error'); return; }
        const restaurantData = { name: document.getElementById('name').value, cuisine: document.getElementById('cuisine').value, rating: document.getElementById('rating').value, deliveryTime: document.getElementById('deliveryTime').value, imageUrl: document.getElementById('imageUrl').value, category: document.getElementById('category').value };
        fetch('http://localhost:8080/api/restaurants', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` }, body: JSON.stringify(restaurantData) })
            .then(response => { if (response.ok) { return response.json(); } else { return response.text().then(text => { throw new Error(text || `HTTP error! Status: ${response.status}`); }); } })
            .then(savedRestaurant => { console.log('Restaurant added:', savedRestaurant); formMessage.textContent = 'Restaurant added successfully!'; formMessage.classList.add('success'); addRestaurantForm.reset(); })
            .catch(error => { console.error('Error adding restaurant:', error); formMessage.textContent = `Error: ${error.message}`; formMessage.classList.add('error'); });
    });
});

// --- 9. Search Functionality ---
document.addEventListener("DOMContentLoaded", function() {
    const searchInput = document.querySelector(".inputel"); // Your search input has class="inputel"
    const restaurantContainer = document.querySelector(".restaurants"); // Container on index.html

    // Only add listener if search input exists
    if (searchInput) {
        searchInput.addEventListener("input", function(event) {
            const query = event.target.value.trim().toLowerCase();

            // Only perform search if on index.html (where the container exists)
            // and if the query is not empty (or maybe after 2-3 characters)
            if (restaurantContainer && query.length > 0) { // Trigger search on any input
                fetchAndDisplaySearchResults(query, restaurantContainer);
            } else if (restaurantContainer && query.length === 0) {
                // If search is cleared, load all restaurants again
                fetchAllRestaurants(restaurantContainer);
            }
        });
    }
});

// Function to fetch and display search results
function fetchAndDisplaySearchResults(query, container) {
    console.log("Searching for:", query);
    container.innerHTML = "<p>Searching...</p>"; // Show loading indicator

    // Use encodeURIComponent to handle special characters in the query
    fetch(`http://localhost:8080/api/restaurants/search?query=${encodeURIComponent(query)}`)
        .then(response => {
            if (!response.ok) {
                throw new Error('Search request failed');
            }
            return response.json();
        })
        .then(restaurants => {
            renderRestaurants(restaurants, container); // Use a common render function
        })
        .catch(error => {
            console.error('Error fetching search results:', error);
            container.innerHTML = "<p>Error loading search results.</p>";
        });
}

// Function to fetch and display ALL restaurants (useful for clearing search)
function fetchAllRestaurants(container) {
    console.log("Fetching all restaurants...");
     container.innerHTML = "<p>Loading restaurants...</p>"; // Show loading indicator

    fetch('http://localhost:8080/api/restaurants')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch all restaurants');
            }
            return response.json();
        })
        .then(restaurants => {
            renderRestaurants(restaurants, container); // Use the same render function
        })
        .catch(error => {
            console.error('Error fetching all restaurants:', error);
             container.innerHTML = "<p>Error loading restaurants.</p>";
        });
}

// Common function to render a list of restaurants into the container
function renderRestaurants(restaurants, container) {
    container.innerHTML = ""; // Clear previous content (loading/results)

    if (!restaurants || restaurants.length === 0) {
        container.innerHTML = "<p>No restaurants found matching your criteria.</p>";
        return;
    }

    restaurants.forEach(restaurant => {
        // You'll need a function similar to createRestaurantCard from before,
        // OR reuse the hardcoded HTML structure logic if you reverted.
        // Let's assume you have a function createRestaurantCardElement(restaurant)
        const card = createRestaurantCardElement(restaurant); // Needs implementation
        container.appendChild(card);
    });

     // IMPORTANT: If you are using hardcoded HTML + filtering, you need to adjust
     // this logic. Instead of fetching/rendering, you'd hide/show existing cards.
     // If you deleted the dynamic loading code, we need to adapt this part.
}

// --- You need to implement or re-use this function ---
// Example based on previous dynamic loading code:
function createRestaurantCardElement(restaurant) {
    const cardLink = document.createElement('a');
    cardLink.className = 'restaurant-card';
    // Use the correct ID format if linking to restaurant.html
    const restaurantId = restaurant.name.toLowerCase().replace(/\s+/g, '-');
    cardLink.href = `restaurant.html?id=${restaurantId}`;
    cardLink.dataset.category = restaurant.category;

    const img = document.createElement('img');
    img.src = restaurant.imageUrl;
    img.alt = restaurant.name;

    const infoDiv = document.createElement('div');
    infoDiv.className = 'restaurant-info';

    const name = document.createElement('h3');
    name.textContent = restaurant.name;

    const cuisine = document.createElement('p');
    cuisine.className = 'restaurant-cuisine';
    cuisine.textContent = restaurant.cuisine;

    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'restaurant-details';

    const rating = document.createElement('span');
    rating.className = 'restaurant-rating';
    rating.textContent = restaurant.rating;

    const time = document.createElement('span');
    time.className = 'restaurant-time';
    time.textContent = restaurant.deliveryTime;

    detailsDiv.appendChild(rating);
    detailsDiv.appendChild(time);
    infoDiv.appendChild(name);
    infoDiv.appendChild(cuisine);
    infoDiv.appendChild(detailsDiv);
    cardLink.appendChild(img);
    cardLink.appendChild(infoDiv);

    return cardLink;
}

// --- IMPORTANT ADJUSTMENT ---
// You might need to remove or adjust the original dynamic loading code (Section 7)
// to prevent conflicts or loading all restaurants twice on page load.
// Decide if you want to load ALL initially, or only load on search/clear.
// For now, let's keep the initial load but ensure renderRestaurants clears correctly.

// --- Find Section 7 (Load Restaurants Dynamically) ---
/* Comment out or modify the original fetch call in Section 7
document.addEventListener("DOMContentLoaded", function() {
    const restaurantContainer = document.querySelector(".restaurants");
    if (!restaurantContainer) { return; }
    // restaurantContainer.innerHTML = "<p>Loading restaurants...</p>"; // Moved to fetchAllRestaurants
    // fetch('http://localhost:8080/api/restaurants')... // Fetch logic moved
    fetchAllRestaurants(restaurantContainer); // Call the new function instead
});
*/

// Make sure section 7 now just calls fetchAllRestaurants if the container exists
document.addEventListener("DOMContentLoaded", function() {
    const restaurantContainer = document.querySelector(".restaurants");
    if (restaurantContainer) {
        fetchAllRestaurants(restaurantContainer); // Load all initially
    }
});