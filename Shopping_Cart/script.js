let cart = [];

// Toggle cart sidebar
function toggleCart() {
    document.getElementById("cart").classList.toggle("show");
}

// Add to cart
function addToCart(id, name, price) {
    let item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id,
            name,
            price,
            quantity: 1
        });
    }

    updateCart();
}

// Update Cart Display
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const totalSpan = document.getElementById("total");

    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");
        div.classList.add("cart-item");

        div.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <div>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    totalSpan.innerText = total;
    cartCount.innerText = count;
}

// Remove an item from cart
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}
