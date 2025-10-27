// orders.js

document.addEventListener('DOMContentLoaded', () => {
    fetchOrderHistory();
    updateCartCountDisplay(); // Update header cart count
});

function fetchOrderHistory() {
    const ordersList = document.getElementById('orders-list');
    const loadingMessage = document.getElementById('loading-message');
    const errorMessage = document.getElementById('error-message');
    const noOrdersMessage = document.getElementById('no-orders-message');

    // Hide messages initially
    if(loadingMessage) loadingMessage.style.display = 'block';
    if(errorMessage) errorMessage.style.display = 'none';
    if(noOrdersMessage) noOrdersMessage.style.display = 'none';
    if (ordersList) ordersList.innerHTML = ''; // Clear previous orders but keep messages

    const token = localStorage.getItem('token');

    if (!token) {
        console.error("No token found. User is not logged in.");
        if(loadingMessage) loadingMessage.style.display = 'none';
        if(errorMessage) {
            errorMessage.textContent = "You must be logged in to view your order history.";
            errorMessage.style.display = 'block';
        }
        // Optionally redirect to login page
        // window.location.href = 'login.html';
        return;
    }

    fetch('/api/orders/my-history', { // Using relative URL assuming same origin or proxy
    // fetch('http://localhost:8080/api/orders/my-history', { // Or absolute URL if needed
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        } else if (response.status === 401 || response.status === 403) {
            throw new Error('Unauthorized. Please log in again.');
        } else {
            throw new Error(`Failed to fetch orders. Status: ${response.status}`);
        }
    })
    .then(orders => {
        if(loadingMessage) loadingMessage.style.display = 'none';

        if (!orders || orders.length === 0) {
            if(noOrdersMessage) noOrdersMessage.style.display = 'block';
            return;
        }

        renderOrders(orders, ordersList);
    })
    .catch(error => {
        console.error('Error fetching order history:', error);
        if(loadingMessage) loadingMessage.style.display = 'none';
        if(errorMessage) {
             errorMessage.textContent = error.message;
             errorMessage.style.display = 'block';
        }
    });
}

function renderOrders(orders, container) {
    container.innerHTML = ''; // Clear container

    orders.forEach(order => {
        const orderCard = document.createElement('div');
        orderCard.className = 'order-card';

        // Format timestamp nicely (requires locale and options)
        const orderDate = new Date(order.orderTimestamp).toLocaleString('en-IN', {
             year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });

        let itemsHtml = '';
        if (order.items && order.items.length > 0) {
            order.items.forEach(item => {
                itemsHtml += `
                    <div class="order-item">
                        <span class="item-details">${item.quantity} x ${item.itemName} (${item.restaurantName || ''})</span>
                        <span class="item-price">$${(item.pricePerItem * item.quantity).toFixed(2)}</span>
                    </div>
                `;
            });
        }

        orderCard.innerHTML = `
            <div class="order-header">
                <h3>Order #${order.id}</h3>
                <span>${orderDate}</span>
            </div>
            <div class="order-items-list">
                ${itemsHtml}
            </div>
            <div class="order-total">
                Total: $${order.totalAmount.toFixed(2)}
            </div>
        `;
        container.appendChild(orderCard);
    });
}

// Make sure updateCartCountDisplay is available
// (It should be defined in index.js which is loaded first on orders.html)
// If not, define it here as well.
/*
function updateCartCountDisplay() {
    // ... implementation ...
}
*/