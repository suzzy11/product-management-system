
let products = JSON.parse(localStorage.getItem("products")) || [];

const productForm = document.getElementById("productForm");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");

// Save products
function saveProducts() {
    localStorage.setItem("products", JSON.stringify(products));
}

// Add product
productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const price = Number(priceInput.value);

    if (!name || price <= 0 || !Number.isFinite(price)) {
        alert("Please enter valid product details.");
        return;
    }

    products.push({
        id: Date.now(),
        name: name,
        price: price
    });

    saveProducts();
    productForm.reset();
    displayProducts();
});

// Display products
function displayProducts() {

    productList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchValue);
    });

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <div class="empty-state">
                <h3>No products found</h3>
                <p>Add a product or try another search.</p>
            </div>
        `;
    }

    filteredProducts.forEach(function(product) {

        const card = document.createElement("div");
        card.className = "product-card";

        const icon = document.createElement("div");
        icon.className = "product-icon";
        icon.innerText = "📦";

        const title = document.createElement("h3");
        title.innerText = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.innerText = "₹" + product.price.toLocaleString("en-IN");

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerText = "Delete Product";

        deleteBtn.addEventListener("click", function() {
            deleteProduct(product.id);
        });

        card.appendChild(icon);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(deleteBtn);

        productList.appendChild(card);
    });

    updateStats();
}

// Delete product
function deleteProduct(id) {

    products = products.filter(function(product) {
        return product.id !== id;
    });

    saveProducts();
    displayProducts();
}

// Update statistics
function updateStats() {

    document.getElementById("totalProducts").innerText =
        products.length;

    const total = products.reduce(function(sum, product) {
        return sum + product.price;
    }, 0);

    document.getElementById("totalValue").innerText =
        "₹" + total.toLocaleString("en-IN");
}

// Search products
searchInput.addEventListener("input", displayProducts);

// Load saved products
displayProducts();
