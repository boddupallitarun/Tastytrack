document.addEventListener("DOMContentLoaded", () => {
    const foodContainer = document.getElementById("food-container");
    const searchInput = document.querySelector(".search-bar input");
    const API_URL = "https://www.themealdb.com/api/json/v1/1/categories.php";

    let foodItems = [];

    // ✅ Fixed Prices for Each Category (Modify as Needed)
    const fixedPrices = {
        "Chicken": 350,
        "Dessert": 250,
        "Lamb": 500,
        "Miscellaneous": 400,
        "Pasta": 300,
        "Pork": 450,
        "Seafood": 600,
        "Side": 200,
        "Starter": 150,
        "Vegan": 280,
        "Vegetarian": 320,
        "Breakfast": 180,
        "Goat": 550
    };

    function getRandomDiscount() {
        return Math.floor(Math.random() * (30 - 10) + 10); // 10% - 30% discount
    }

    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            // Remove "Beef" from the category list, set price & discount
            foodItems = data.categories
                .filter(item => item.strCategory.toLowerCase() !== "beef")
                .map(item => {
                    let price = fixedPrices[item.strCategory] || 300; // Default to 300 if not listed
                    let discount = getRandomDiscount();
                    let discountedPrice = Math.floor(price - (price * discount / 100));

                    return { ...item, price, discount, discountedPrice };
                });

            displayFoodItems(foodItems);
        })
        .catch(error => {
            console.error("Error fetching data:", error);
            foodContainer.innerHTML = `<p class="error-message">Failed to load food items. Please try again.</p>`;
        });

    function displayFoodItems(items) {
        foodContainer.innerHTML = "";
        items.forEach(item => {
            const foodCard = document.createElement("div");
            foodCard.classList.add("food-card");
            foodCard.innerHTML = `
                <img src="${item.strCategoryThumb}" alt="${item.strCategory}">
                <h3 class="food-name">${item.strCategory}</h3>
                <p>${item.strCategoryDescription.substring(0, 80)}...</p>
                <p class="food-price">
                    Price: <span class="original-price">Rs. ${item.price}</span>
                </p>
                 <p>
                    Discounted: <span class="discounted-price">Rs. ${item.discountedPrice}</span>
                    </p>
                    <p>
                    <span class="discount-tag">(${item.discount}% OFF)</span>
                </p>
                <button class="order-btn" data-name="${item.strCategory}" data-image="${item.strCategoryThumb}" data-price="${item.discountedPrice}">Order Now</button>
            `;
            foodContainer.appendChild(foodCard);
        });

        // Add event listeners to "Order Now" buttons
        document.querySelectorAll(".order-btn").forEach(button => {
            button.addEventListener("click", function() {
                const foodItem = {
                    name: this.getAttribute("data-name"),
                    image: this.getAttribute("data-image"),
                    price: parseInt(this.getAttribute("data-price")), // Store discounted price
                    quantity: 1
                };

                let cart = JSON.parse(localStorage.getItem("cart")) || [];
                cart.push(foodItem);
                localStorage.setItem("cart", JSON.stringify(cart));

                alert(`${foodItem.name} added to cart!`);
                window.location.href = "cart.html"; // Redirect to cart page
            });
        });
    }

    // ✅ Search Functionality
    searchInput.addEventListener("input", () => {
        const searchQuery = searchInput.value.toLowerCase();
        const filteredItems = foodItems.filter(item =>
            item.strCategory.toLowerCase().includes(searchQuery)
        );
        displayFoodItems(filteredItems);
    });


    // ✅ Search Functionality (Placed Outside displayFoodItems to Prevent Multiple Event Bindings)
    searchInput.addEventListener("input", () => {
        const searchQuery = searchInput.value.toLowerCase();
        const filteredItems = foodItems.filter(item =>
            item.strCategory.toLowerCase().includes(searchQuery)
        );
        displayFoodItems(filteredItems);
    });
    let index = 0;
const images = document.querySelectorAll('.hero-image');

function changeImage() {
    images[index].classList.remove('active');
    index = (index + 1) % images.length;
    images[index].classList.add('active');
}
setInterval(changeImage, 4000); // Change image every 3 seconds


});

