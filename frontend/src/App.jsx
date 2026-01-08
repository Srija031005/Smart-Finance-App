import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  // Load all expenses from backend
  const fetchExpenses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/expenses");
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Add a new expense
  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/expenses", { title, amount, category });
      setTitle(""); setAmount(""); setCategory("");
      fetchExpenses(); // refresh list
    } catch (err) {
      console.error(err);
    }
  };
  const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`);
    fetchExpenses(); // refresh list after deletion
  } catch (err) {
    console.error(err);
  }
};


  return (
    <div style={{
  width: "90vw",
  height: "100vh",
  padding: "1rem",
  fontFamily: "Arial, sans-serif",
  overflow: "auto"
}}>

      <h1>Smart Finance App 💸</h1>

      {/* Expense Form */}
      <form onSubmit={handleAddExpense} style={{
  display: "flex",
  gap: "0.5rem",
  marginBottom: "2rem",
  flexWrap: "wrap"
}}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <input placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required />
        <input placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
        <button type="submit">Add Expense</button>
      </form>
<h2>Totals</h2>
<p style={{ fontWeight: "bold" }}>
  Total Expenses: ₹{expenses.reduce((acc, exp) => acc + Number(exp.amount), 0)}
</p>

<h3>Category-wise Expenses</h3>
<ul style={{ listStyle: "none", padding: 0 }}>
  {["Food", "Bills", "Transport", "Others"].map((cat) => {
    const catTotal = expenses
      .filter((exp) => exp.category === cat)
      .reduce((acc, exp) => acc + Number(exp.amount), 0);
    return (
      <li key={cat} style={{ padding: "0.3rem 0" }}>
        {cat}: ₹{catTotal}
      </li>
    );
  })}
</ul>


      {/* Expense List */}
      <h2>All Expenses</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
  {expenses.map((exp) => (
    <li key={exp._id} style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "0.5rem 1rem",
      marginBottom: "0.5rem",
      borderRadius: "6px",
      backgroundColor: "#ee7979ff",
      border: "1px solid #ddd"
    }}>
      <span>{exp.title} - ₹{exp.amount} ({exp.category})</span>
      <button onClick={() => handleDelete(exp._id)} style={{
        padding: "0.3rem 0.6rem",
        borderRadius: "6px",
        border: "none",
        backgroundColor: "#460000ff",
        color: "#fff",
        cursor: "pointer"
      }}>Delete</button>
    </li>
  ))}
</ul>


    </div>
  );
}

export default App;
