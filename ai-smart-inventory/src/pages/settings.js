
import React, { useState } from "react";

function Settings() {

  const [form, setForm] = useState({
    adminName: "Admin",
    email: "admin@gmail.com",
    storeName: "SmartStock Store",
    storeAddress: "Cuddalore",
    alertLimit: 10,
    notifications: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    marginBottom: "18px",
    border: "1px solid #cbd5e1",
    borderRadius: "6px"
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Settings</h2>
      <p>Manage your inventory application settings.</p>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "25px",
          marginTop: "25px",
          borderRadius: "12px",
          maxWidth: "700px"
        }}
      >

        <h3>Admin Profile</h3>

        <label>Admin Name</label>
        <input
          style={inputStyle}
          name="adminName"
          value={form.adminName}
          onChange={handleChange}
          required
        />

        <label>Email Address</label>
        <input
          style={inputStyle}
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <h3>Store Information</h3>

        <label>Store Name</label>
        <input
          style={inputStyle}
          name="storeName"
          value={form.storeName}
          onChange={handleChange}
          required
        />

        <label>Store Address</label>
        <input
          style={inputStyle}
          name="storeAddress"
          value={form.storeAddress}
          onChange={handleChange}
          required
        />

        <h3>Inventory Alerts</h3>

        <label>Low Stock Alert Limit</label>
        <input
          style={inputStyle}
          type="number"
          min="0"
          name="alertLimit"
          value={form.alertLimit}
          onChange={handleChange}
          required
        />

        <label>
          <input
            type="checkbox"
            name="notifications"
            checked={form.notifications}
            onChange={handleChange}
          />
          {" "}Enable Notifications
        </label>

        <br /><br />

        <button
          type="submit"
          style={{
            padding: "12px 25px",
            background: "#304ffe",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}
        >
          Save Settings
        </button>

      </form>

    </div>
  );
}

export default Settings;
