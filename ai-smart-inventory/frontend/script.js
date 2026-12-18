
let products = JSON.parse(localStorage.getItem("products")) || [];
let suppliers = JSON.parse(localStorage.getItem("suppliers")) || [];

function saveData() {
    localStorage.setItem("products", JSON.stringify(products));
    localStorage.setItem("suppliers", JSON.stringify(suppliers));
}

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    document.getElementById(pageId).classList.remove("hidden");

    document.querySelectorAll(".sidebar a").forEach(link => {
        link.classList.remove("active");
    });

    const activeLink = document.querySelector(
        `.sidebar a[onclick="showPage('${pageId}')"]`
    );

    if (activeLink) activeLink.classList.add("active");
}

function addProduct() {
    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("category").value.trim();
    const quantity = Number(document.getElementById("quantity").value);
    const price = Number(document.getElementById("price").value);

    if (!name || !category || quantity < 0 || !Number.isFinite(quantity) ||
        price < 0 || !Number.isFinite(price) ||
        document.getElementById("quantity").value === "" ||
        document.getElementById("price").value === "") {
        alert("Please enter valid product details.");
        return;
    }

    products.push({
        name,
        category,
        quantity,
        price
    });

    saveData();
    clearProductForm();
    renderData();

    alert("Product added successfully!");
}

function clearProductForm() {
    document.getElementById("productName").value = "";
    document.getElementById("category").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("price").value = "";
}

function deleteProduct(index) {
    products.splice(index, 1);
    saveData();
    renderData();
}

function addSupplier() {
    const name = document.getElementById("supplierName").value.trim();
    const phone = document.getElementById("supplierPhone").value.trim();

    if (!name || !phone) {
        alert("Please enter supplier details.");
        return;
    }

    suppliers.push({ name, phone });

    saveData();

    document.getElementById("supplierName").value = "";
    document.getElementById("supplierPhone").value = "";

    renderData();
    alert("Supplier added successfully!");
}

function renderData() {
    const productTable = document.getElementById("productTable");
    const dashboardTable = document.getElementById("dashboardTable");
    const stockTable = document.getElementById("stockTable");
    const supplierTable = document.getElementById("supplierTable");

    productTable.innerHTML = "";
    dashboardTable.innerHTML = "";
    stockTable.innerHTML = "";
    supplierTable.innerHTML = "";

    products.forEach((product, index) => {
        productTable.innerHTML += `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${product.quantity}</td>
                <td>₹${product.price.toFixed(2)}</td>
                <td>
                    <button class="delete-btn" onclick="deleteProduct(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        dashboardTable.innerHTML += `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${escapeHTML(product.category)}</td>
                <td>${product.quantity}</td>
                <td>₹${product.price.toFixed(2)}</td>
            </tr>
        `;

        stockTable.innerHTML += `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${product.quantity}</td>
                <td class="${product.quantity < 10 ? "status-low" : "status-good"}">
                    ${product.quantity < 10 ? "Low Stock" : "Available"}
                </td>
            </tr>
        `;
    });

    suppliers.forEach(supplier => {
        supplierTable.innerHTML += `
            <tr>
                <td>${escapeHTML(supplier.name)}</td>
                <td>${escapeHTML(supplier.phone)}</td>
            </tr>
        `;
    });

    document.getElementById("totalProducts").textContent = products.length;

    document.getElementById("totalStock").textContent =
        products.reduce((total, product) => total + product.quantity, 0);

    document.getElementById("lowStock").textContent =
        products.filter(product => product.quantity < 10).length;

    document.getElementById("totalSuppliers").textContent = suppliers.length;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function exportReport() {
    const rows = [
        ["Product", "Category", "Quantity", "Price"],
        ...products.map(product => [
            product.name,
            product.category,
            product.quantity,
            product.price
        ])
    ];

    const csv = rows.map(row =>
        row.map(value => `"${String(value).replace(/"/g, '""')}"`).join(",")
    ).join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "inventory-report.csv";
    link.click();

    URL.revokeObjectURL(url);
}

renderData();
