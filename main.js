/* ========== PRODUCT DATA ========== */
const products = [
    { id: 1, name: "4-Person Tent", price: 129, category: "camping" },
    { id: 2, name: "Sleeping Bag", price: 79, category: "camping" },
    { id: 3, name: "Kayak", price: 299, category: "water" },
    { id: 4, name: "Life Jacket", price: 49, category: "water" },
    { id: 5, name: "Snowboard", price: 399, category: "winter" },
    { id: 6, name: "Ski Helmet", price: 89, category: "winter" }
];

/* ========== RENDER PRODUCTS ========== */
const productGrid = document.getElementById("productGrid");

function renderProducts() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filter = document.getElementById("filterCategory").value;

    productGrid.innerHTML = "";

    products
        .filter(p =>
            p.name.toLowerCase().includes(search) &&
            (filter === "all" || p.category === filter)
        )
        .forEach(p => {
            productGrid.innerHTML += `
                <div class="card">
                    <h3>${p.name}</h3>
                    <p>$${p.price}</p>
                    <button onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            `;
        });
}

document.getElementById("searchInput").oninput = renderProducts;
document.getElementById("filterCategory").onchange = renderProducts;

renderProducts();

/* ========== SHOPPING CART ========== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
}

/* Add item */
function addToCart(id) {
    const item = products.find(p => p.id === id);
    cart.push(item);
    saveCart();
}

/* Update UI */
function updateCartUI() {
    document.getElementById("cartCount").innerText = cart.length;

    const cartItems = document.getElementById("cartItems");
    const total = document.getElementById("cartTotal");

    cartItems.innerHTML = "";
    let sum = 0;

    cart.forEach((item, i) => {
        sum += item.price;
        cartItems.innerHTML += `
            <div class="cart-item">
                ${item.name} — $${item.price}
                <button onclick="removeItem(${i})">Remove</button>
            </div>
        `;
    });

    total.innerText = sum.toFixed(2);
}

updateCartUI();

/* Remove item */
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
}

/* ========== CART PANEL ========== */
const cartPanel = document.getElementById("cartPanel");
document.getElementById("openCart").onclick = () => cartPanel.classList.add("visible");
document.getElementById("closeCart").onclick = () => cartPanel.classList.remove("visible");

/* ========== DARK MODE ========== */
const darkToggle = document.getElementById("darkToggle");

function loadTheme() {
    if (localStorage.getItem("dark") === "true") {
        document.body.classList.add("dark");
        darkToggle.innerText = "☀️";
    }
}
loadTheme();

darkToggle.onclick = () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    darkToggle.innerText = isDark ? "☀️" : "🌙";
    localStorage.setItem("dark", isDark);
};
