import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-custom mb-4">
      <div className="container">
        <a className="navbar-brand" href="#">💰 Expense Tracker</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#">Dashboard</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Expenses</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">Reports</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
