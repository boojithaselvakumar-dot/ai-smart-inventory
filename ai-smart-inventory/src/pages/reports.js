
import React, { useState } from "react";

function Reports() {
  const [filter, setFilter] = useState("All");

  const products = [
    { id: 1, name: "Laptop", category: "Electronics", quantity: 25, price: 45000, minimum: 10 },
    { id: 2, name: "Keyboard", category: "Accessories", quantity: 8, price: 800, minimum: 10 },
    { id: 3, name: "Mouse", category: "Accessories", quantity: 102, price: 500, minimum: 15 },
    { id: 4, name: "Monitor", category: "Electronics", quantity: 30, price: 10000, minimum: 10 },
    { id: 5, name: "Printer", category: "Electronics", quantity: 5, price: 12000, minimum: 10 }
  ];

  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.quantity, 0
  );

  const lowStock = products.filter(
    product => product.quantity <= product.minimum
  ).length;

  const stockValue = products.reduce(
    (total, product) => total + product.quantity * product.price, 0
  );

  const filteredProducts = products.filter(product => {
    if (filter === "Low Stock") {
      return product.quantity <= product.minimum;
    }
    if (filter === "Available") {
      return product.quantity > product.minimum;
    }
    return true;
  });

  const downloadCSV = () => {
    const headers = [
      "ID", "Product", "Category", "Quantity",
      "Price", "Minimum Stock", "Status"
    ];

    const rows = products.map(product => [
      product.id,
      product.name,
      product.category,
      product.quantity,
      product.price,
      product.minimum,
      product.quantity <= product.minimum ? "Low Stock" : "Available"
    ]);

    const csv = [headers, ...rows]
      .map(row => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "SmartStock_Inventory_Report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const cardStyle = {
    background: "white",
    padding: "22px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.06)"
  };

  return (
    <div style={{ padding: "10px" }}>

      <h2>Inventory Reports</h2>
      <p>View and analyze your inventory performance.</p>

      {/* Summary Cards */}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
        gap: "15px",
        marginTop: "25px"
      }}>

        <div style={cardStyle}>
          <h4>Total Products</h4>
          <h2 style={{ color: "#304ffe" }}>{totalProducts}</h2>
        </div>

        <div style={cardStyle}>
          <h4>Available Stock</h4>
          <h2 style={{ color: "green" }}>{totalStock}</h2>
        </div>

        <div style={cardStyle}>
          <h4>Low Stock Items</h4>
          <h2 style={{ color: "red" }}>{lowStock}</h2>
        </div>

        <div style={cardStyle}>
          <h4>Total Stock Value</h4>
          <h2 style={{ color: "#8e44ad" }}>
            ₹{stockValue.toLocaleString("en-IN")}
          </h2>
        </div>

      </div>

      {/* Filter and Download */}

      <div style={{
        ...cardStyle,
        marginTop: "25px"
      }}>

        <h3>Stock Report</h3>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "10px", marginRight: "15px" }}
        >
          <option value="All">All Products</option>
          <option value="Available">Available Stock</option>
          <option value="Low Stock">Low Stock</option>
        </select>

        <button
          onClick={downloadCSV}
          style={{
            padding: "11px 18px",
            background: "#304ffe",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Download CSV
        </button>

        <div style={{ overflowX: "auto", marginTop: "20px" }}>

          <table width="100%" cellPadding="12">
            <thead>
              <tr style={{ background: "#eef2ff" }}>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>{product.quantity}</td>
                  <td>₹{product.price.toLocaleString("en-IN")}</td>
                  <td style={{
                    color: product.quantity <= product.minimum
                      ? "red" : "green",
                    fontWeight: "bold"
                  }}>
                    {product.quantity <= product.minimum
                      ? "Low Stock" : "Available"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProducts.length === 0 && (
            <p>No products found.</p>
          )}

        </div>
      </div>

      {/* Stock Overview */}

      <div style={{
        ...cardStyle,
        marginTop: "25px"
      }}>
        <h3>Stock Quantity Overview</h3>

        {products.map(product => (
          <div key={product.id} style={{ marginBottom: "18px" }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between"
            }}>
              <span>{product.name}</span>
              <strong>{product.quantity}</strong>
            </div>

            <div style={{
              background: "#e5e7eb",
              height: "12px",
              borderRadius: "10px",
              marginTop: "7px"
            }}>
              <div style={{
                width: `${Math.min(product.quantity / 120 * 100, 100)}%`,
                background: product.quantity <= product.minimum
                  ? "#ef4444" : "#304ffe",
                height: "12px",
                borderRadius: "10px"
              }} />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Reports;
