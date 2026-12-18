
import React from "react";
import {
  LayoutDashboard,
  Package,
  Boxes,
  Truck,
  BarChart3,
  Settings
} from "lucide-react";

function Sidebar({ activePage, onNavigate }) {

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Products", icon: <Package size={20} /> },
    { name: "Stock Management", icon: <Boxes size={20} /> },
    { name: "Suppliers", icon: <Truck size={20} /> },
    { name: "Reports", icon: <BarChart3 size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> }
  ];

  return (
    <div className="sidebar">

      <h2>SmartStock AI</h2>

      <p className="menu-title">MAIN MENU</p>

      {menuItems.map((item) => (
        <div
          key={item.name}
          className={`menu-item ${
            activePage === item.name ? "active" : ""
          }`}
          onClick={() => onNavigate(item.name)}
        >
          {item.icon}
          {item.name}
        </div>
      ))}

    </div>
  );
}

export default Sidebar;
