
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceElement = document.getElementById('total-price');

function getRandomPrice() {
    return (Math.random() * (500 - 100) + 100).toFixed(2);
}

function addToCart(item) {
    item.price = parseFloat(getRandomPrice());
    item.quantity = 1;
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function updateCart() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price * item.quantity;
        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <span>${item.name}</span>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${index})">-</button>
                    <span class="quantity-text">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                </div>
                <span>Rs. ${(item.price * item.quantity).toFixed(2)}</span>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });
    totalPriceElement.textContent = total.toFixed(2);
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function increaseQuantity(index) {
    cart[index].quantity++;
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function checkout() {
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;
    if (paymentMethod === 'coins') {
        alert('Payment completed using Redeem Coins!');
    } else if (paymentMethod === 'cod') {
        alert('Cash on Delivery selected. Please have the amount ready.');
    } 
    localStorage.removeItem('cart');
    updateCart();
}

updateCart();

