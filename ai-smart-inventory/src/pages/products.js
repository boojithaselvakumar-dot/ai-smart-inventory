
import React, { useState } from "react";

function Products() {

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 45000,
      quantity: 25
    },
    {
      id: 2,
      name: "Keyboard",
      category: "Accessories",
      price: 800,
      quantity: 8
    },
    {
      id: 3,
      name: "Mouse",
      category: "Accessories",
      price: 500,
      quantity: 50
    }
  ]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      id: editId || Date.now(),
      name,
      category,
      price: Number(price),
      quantity: Number(quantity)
    };

    if (editId) {
      setProducts(products.map((p) =>
        p.id === editId ? productData : p
      ));
      setEditId(null);
    } else {
      setProducts([...products, productData]);
    }

    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price);
    setQuantity(product.quantity);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="products-page">

      <h2>Product Management</h2>
      <p>Manage your inventory products</p>

      <form className="product-form" onSubmit={handleSubmit}>

        <h3>{editId ? "Edit Product" : "Add New Product"}</h3>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="0"
          required
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          min="0"
          required
        />

        <button type="submit">
          {editId ? "Update Product" : "Add Product"}
        </button>

      </form>

      <div className="product-list">

        <h3>All Products</h3>

        <input
          type="text"
          placeholder="Search product..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price}</td>
                <td>{product.quantity}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => handleEdit(product)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(product.id)}
                  >
                    Delete
                  </button>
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
  );
}

export default Products;
