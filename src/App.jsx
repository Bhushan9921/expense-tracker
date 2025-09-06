import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "./components/Navbar";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA66CC"];

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount || !form.date) return;

    setExpenses([...expenses, { ...form, id: Date.now() }]);
    setForm({ title: "", amount: "", category: "Food", date: "" });
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const total = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

  const chartData = Object.values(
    expenses.reduce((acc, exp) => {
      if (!acc[exp.category]) acc[exp.category] = { name: exp.category, value: 0 };
      acc[exp.category].value += parseFloat(exp.amount);
      return acc;
    }, {})
  );

  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="container py-4">
        <h1 className="text-center mb-4">💰 Smart Expense Tracker</h1>

        <div className="row">
          {/* Add Expense Form */}
          <div className="col-md-4">
            <div className="card shadow p-3 mb-4">
              <h5>Add Expense</h5>
              <form onSubmit={addExpense}>
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Title"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <input
                  type="number"
                  className="form-control mb-2"
                  placeholder="Amount"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                />
                <select
                  className="form-control mb-2"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>Food</option>
                  <option>Travel</option>
                  <option>Shopping</option>
                  <option>Bills</option>
                  <option>Other</option>
                </select>
                <input
                  type="date"
                  className="form-control mb-2"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <button className="btn btn-primary w-100" type="submit">
                  Add Expense
                </button>
              </form>
            </div>
          </div>

          {/* Expense List */}
          <div className="col-md-4">
            <div className="card shadow p-3 mb-4">
              <h5>Expenses</h5>
              <ul className="list-group">
                {expenses.length === 0 && (
                  <li className="list-group-item text-center">No expenses yet</li>
                )}
                {expenses.map((exp) => (
                  <li
                    key={exp.id}
                    className="list-group-item d-flex justify-content-between align-items-center"
                  >
                    <div>
                      <strong>{exp.title}</strong> – ₹{exp.amount} <br />
                      <small>
                        {exp.category} | {new Date(exp.date).toLocaleDateString()}
                      </small>
                    </div>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => deleteExpense(exp.id)}
                    >
                      ✖
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-3 fw-bold text-center">Total: ₹{total}</div>
            </div>
          </div>

          {/* Chart */}
          <div className="col-md-4">
            <div className="card shadow p-3 mb-4">
              <h5>Category Breakdown</h5>
              <div style={{ width: "100%", height: 300 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={chartData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label
                    >
                      {chartData.map((_, index) => (
                        <Cell
                          key={index}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
