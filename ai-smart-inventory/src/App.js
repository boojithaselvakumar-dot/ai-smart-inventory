
import React, { useState } from "react";

import Navbar from "./components/navbar";
import Dashboard from "./pages/dashboard";
import Products from "./pages/products";
import Stock from "./pages/stock";
import Suppliers from "./pages/suppliers";
import Reports from "./pages/reports";
import Settings from "./pages/settings";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const menuItems = [
    "Dashboard",
    "Products",
    "Stock Management",
    "Suppliers",
    "Reports",
    "Settings"
  ];

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard />;
      case "Products":
        return <Products />;
      case "Stock Management":
        return <Stock />;
      case "Suppliers":
        return <Suppliers />;
      case "Reports":
        return <Reports />;
      case "Settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">

      <div className="sidebar">
        <h2>SmartStock AI</h2>
        <p className="menu-title">MAIN MENU</p>

        {menuItems.map((item) => (
          <div
            key={item}
            className={`menu-item ${
              activePage === item ? "active" : ""
            }`}
            onClick={() => setActivePage(item)}
          >
            {item}
          </div>
        ))}
      </div>

      <div className="main-content">
        <Navbar />
        {renderPage()}
      </div>

    </div>
  );
}

export default App;
