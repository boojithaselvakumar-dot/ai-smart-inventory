
import React from "react";
import { Search, Bell, User } from "lucide-react";

function Navbar() {
  return (
    <div className="navbar">
      <h3>Inventory Dashboard</h3>

      <div className="navbar-right">
        <Search size={20} />
        <Bell size={20} />
        <User size={20} />
        <span>Admin</span>
      </div>
    </div>
  );
}

export default Navbar;
