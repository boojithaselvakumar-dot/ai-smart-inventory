
import React, { useState } from "react";

function Stock() {

  const [stock, setStock] = useState([
    { id: 1, name: "Laptop", quantity: 25, minimum: 10 },
    { id: 2, name: "Keyboard", quantity: 8, minimum: 10 },
    { id: 3, name: "Mouse", quantity: 50, minimum: 15 },
    { id: 4, name: "Monitor", quantity: 30, minimum: 10 }
  ]);

  const [productId, setProductId] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("IN");
  const [history, setHistory] = useState([]);

  const handleStock = (e) => {
    e.preventDefault();

    const selected = stock.find(
      (item) => item.id === Number(productId)
    );

    const qty = Number(amount);

    if (!selected || !Number.isInteger(qty) || qty <= 0) {
      alert("Enter a valid product and quantity");
      return;
    }

    if (type === "OUT" && selected.quantity < qty) {
      alert("Insufficient stock!");
      return;
    }

    setStock(stock.map((item) =>
      item.id === Number(productId)
        ? {
            ...item,
            quantity: type === "IN"
              ? item.quantity + qty
              : item.quantity - qty
          }
        : item
    ));

    setHistory([
      ...history,
      {
        name: selected.name,
        type,
        quantity: qty,
        date: new Date().toLocaleString()
      }
    ]);

    setProductId("");
    setAmount("");
    alert("Stock updated successfully!");
  };

  return (
    <div className="products-page">

      <h2>Stock Management</h2>
      <p>Manage stock in and stock out operations</p>

      <form className="product-form" onSubmit={handleStock}>

        <h3>Update Stock</h3>

        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
        >
          <option value="">Select Product</option>
          {stock.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="IN">Stock In</option>
          <option value="OUT">Stock Out</option>
        </select>

        <input
          type="number"
          placeholder="Enter Quantity"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="1"
          step="1"
          required
        />

        <button type="submit">Update Stock</button>

      </form>

      <div className="product-list">

        <h3>Available Stock</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Minimum Stock</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {stock.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.quantity}</td>
                <td>{item.minimum}</td>
                <td>
                  {item.quantity <= item.minimum
                    ? "Low Stock"
                    : "Available"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

      <div className="product-list">

        <h3>Stock Transaction History</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item, index) => (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.quantity}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </div>
  );
}

export default Stock;
