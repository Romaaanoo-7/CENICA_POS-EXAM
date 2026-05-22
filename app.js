/**
 * POS SYSTEM LOGIC
 * Demonstrates Vanilla JS DOM manipulation, array filtering, and state management.
 */

// 1. Data Source (Simulating a database)
const menuItems = [
    { id: 1, name: 'Artisanal Espresso', price: 190, img: './images/espresso.jpg' },
    { id: 2, name: 'Matcha Latte', price: 280, img: './images/matcha.jpg' },
    { id: 3, name: 'Vegan Croissant', price: 220, img: './images/croissant.jpg' },
    { id: 4, name: 'Wildberry Hibiscus', price: 250, img: './images/hibiscus.jpg' },
    { id: 5, name: 'Forest Honey', price: 260, img: './images/honey.jpg' },
    { id: 6, name: 'Avocado Toast', price: 470, img: './images/avocado.jpg' },
    { id: 7, name: 'Cold Brew Cascade', price: 300, img: './images/coldbrew.jpg' },
    { id: 8, name: 'Earthy Mushroom', price: 360, img: './images/mushroom.jpg' }
];

// 2. State Variables
let cart = []; // Holds the ordered items
let currentTotal = 0; // Tracks the total price

// 3. DOM Elements
const menuContainer = document.getElementById('menuContainer');
const cartContainer = document.getElementById('cartContainer');
const totalPriceEl = document.getElementById('totalPrice');
const paymentAmountEl = document.getElementById('paymentAmount');
const searchInput = document.getElementById('searchInput');
const payBtn = document.getElementById('payBtn');
const printBtn = document.getElementById('printBtn');

// 4. Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderMenu(menuItems);
});

// 5. Core Functions

/**
 * Renders the menu grid dynamically based on the provided array.
 * Uses map() and join() for efficient DOM updating.
 */
function renderMenu(items) {
    menuContainer.innerHTML = items.map(item => `
        <div class="col-sm-6 col-md-4 col-lg-3">
            <div class="card card-menu h-100">
                <img src="${item.img}" class="card-img-top menu-img" alt="${item.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text mb-2">${item.price} PHP</p>
                    <div class="mt-auto">
                        <input type="number" id="qty-${item.id}" class="form-control mb-2" value="1" min="1">
                        <button class="btn btn-primary w-100" onclick="addToOrder(${item.id})">Add to order</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Handles adding items to the cart state.
 * Validates quantity and updates existing cart items if necessary.
 */
function addToOrder(itemId) {
    const qtyInput = document.getElementById(`qty-${itemId}`);
    const qty = parseInt(qtyInput.value);

    // Guard clause: Prevent invalid quantities
    if (isNaN(qty) || qty <= 0) {
        alert('Please enter a valid quantity.');
        return;
    }

    // Find the item details from our "database"
    const item = menuItems.find(m => m.id === itemId);

    // Check if item already exists in cart to update quantity instead of duplicating
    const existingCartItem = cart.find(c => c.id === itemId);
    
    if (existingCartItem) {
        existingCartItem.quantity += qty;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: qty
        });
    }

    // Reset input back to 1 after adding
    qtyInput.value = 1;

    // Trigger UI updates
    updateCartUI();
}

/**
 * Re-renders the cart sidebar and recalculates the total.
 */
function updateCartUI() {
    currentTotal = 0; // Reset total before recalculating

    if (cart.length === 0) {
        cartContainer.innerHTML = '<li class="list-group-item text-muted text-center py-4">Cart is empty</li>';
        totalPriceEl.textContent = '0';
        return;
    }

    cartContainer.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        currentTotal += itemTotal; // Accumulate total

        return `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <h5 class="my-0">${item.name}</h5>
                </div>
                <span class="text-success fw-bold">Qty: ${item.quantity}</span>
            </li>
        `;
    }).join('');

    // Update DOM total
    totalPriceEl.textContent = currentTotal;
}

// 6. Event Listeners

// Search Feature (UI Improvement)
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm)
    );
    renderMenu(filteredItems);
});

// Process Payment Feature
payBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add items to your order first.');
        return;
    }

    const amountTendered = parseFloat(paymentAmountEl.value);

    // Validation
    if (isNaN(amountTendered)) {
        alert('Please enter a valid payment amount.');
        return;
    }

    if (amountTendered < currentTotal) {
        alert('Insufficient amount. Please enter an amount greater than or equal to the total.');
        return;
    }

    // Calculate change and finish transaction
    const change = amountTendered - currentTotal;
    
    // Simulate the exact alert shown in the screenshot
    alert(`Thanks for ordering! Here's your ${change} pesos change`);

    // Reset the POS system for the next customer
    cart = [];
    paymentAmountEl.value = '';
    updateCartUI();
});

// Print Receipt Feature (UI Improvement)
printBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Nothing to print. Cart is empty.');
        return;
    }
    window.print();
});