
import React from "react";
import {
  Package,
  Boxes,
  AlertTriangle,
  Truck
} from "lucide-react";

function Dashboard() {

  const inventoryData = [
    {
      title: "Total Products",
      value: "250",
      icon: <Package size={28} />,
      color: "blue"
    },
    {
      title: "Available Stock",
      value: "1,850",
      icon: <Boxes size={28} />,
      color: "green"
    },
    {
      title: "Low Stock Items",
      value: "18",
      icon: <AlertTriangle size={28} />,
      color: "orange"
    },
    {
      title: "Total Suppliers",
      value: "35",
      icon: <Truck size={28} />,
      color: "purple"
    }
  ];

  return (
    <div className="dashboard">

      <h2>Dashboard Overview</h2>
      <p>Welcome to Smart Inventory Management System</p>

      <div className="cards">

        {inventoryData.map((item, index) => (
          <div className="card" key={index}>

            <div className={`card-icon ${item.color}`}>
              {item.icon}
            </div>

            <div>
              <h4>{item.title}</h4>
              <h2>{item.value}</h2>
            </div>

          </div>
        ))}

      </div>

      <div className="recent-section">
        <h3>Recent Inventory Activity</h3>

        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Laptop</td>
              <td>Electronics</td>
              <td>25</td>
              <td>Available</td>
            </tr>

            <tr>
              <td>Keyboard</td>
              <td>Accessories</td>
              <td>8</td>
              <td>Low Stock</td>
            </tr>

            <tr>
              <td>Mouse</td>
              <td>Accessories</td>
              <td>50</td>
              <td>Available</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default Dashboard;
