
import React, { useState } from "react";

function Suppliers() {
  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      name: "ABC Technologies",
      company: "ABC Pvt Ltd",
      phone: "9876543210",
      email: "abc@gmail.com",
      address: "Chennai"
    },
    {
      id: 2,
      name: "Ravi Kumar",
      company: "RK Electronics",
      phone: "9876501234",
      email: "ravi@gmail.com",
      address: "Cuddalore"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    address: ""
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setSuppliers(
        suppliers.map((supplier) =>
          supplier.id === editId
            ? { ...form, id: editId }
            : supplier
        )
      );
      setEditId(null);
    } else {
      setSuppliers([
        ...suppliers,
        { ...form, id: Date.now() }
      ]);
    }

    setForm({
      name: "",
      company: "",
      phone: "",
      email: "",
      address: ""
    });
  };

  const handleEdit = (supplier) => {
    setForm({
      name: supplier.name,
      company: supplier.company,
      phone: supplier.phone,
      email: supplier.email,
      address: supplier.address
    });
    setEditId(supplier.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this supplier?")) {
      setSuppliers(
        suppliers.filter((supplier) => supplier.id !== id)
      );
    }
  };

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.name.toLowerCase().includes(search.toLowerCase()) ||
    supplier.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "30px" }}>
      <h2>Supplier Management</h2>
      <p>Manage your inventory suppliers</p>

      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <h3>{editId ? "Edit Supplier" : "Add New Supplier"}</h3>

        <form onSubmit={handleSubmit}>
          {[
            ["name", "Supplier Name"],
            ["company", "Company Name"],
            ["phone", "Phone Number"],
            ["email", "Email Address"],
            ["address", "Address"]
          ].map(([field, placeholder]) => (
            <input
              key={field}
              name={field}
              placeholder={placeholder}
              value={form[field]}
              onChange={handleChange}
              required
              style={{
                padding: "12px",
                margin: "8px",
                width: "180px"
              }}
            />
          ))}

          <button type="submit" style={{
            padding: "12px 20px",
            background: "#304ffe",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}>
            {editId ? "Update Supplier" : "Add Supplier"}
          </button>
        </form>
      </div>

      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h3>All Suppliers</h3>

        <input
          placeholder="Search supplier..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "10px", marginBottom: "15px" }}
        />

        <table width="100%" cellPadding="12">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Company</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSuppliers.map((supplier) => (
              <tr key={supplier.id}>
                <td>{supplier.id}</td>
                <td>{supplier.name}</td>
                <td>{supplier.company}</td>
                <td>{supplier.phone}</td>
                <td>{supplier.email}</td>
                <td>{supplier.address}</td>
                <td>
                  <button onClick={() => handleEdit(supplier)}>
                    Edit
                  </button>
                  {" "}
                  <button onClick={() => handleDelete(supplier.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSuppliers.length === 0 && <p>No suppliers found.</p>}
      </div>
    </div>
  );
}

export default Suppliers;
