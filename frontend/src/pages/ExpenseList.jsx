import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CSVLink } from 'react-csv';
import { Edit2, Trash2, Download } from 'lucide-react';
import api from '../services/api';

const ExpenseList = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get('/expenses');
      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await api.delete(`/expenses/${id}`);
        setExpenses(expenses.filter(e => e._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const filteredExpenses = expenses.filter(e => 
    e.title.toLowerCase().includes(filter.toLowerCase()) ||
    e.category.toLowerCase().includes(filter.toLowerCase())
  );

  const csvHeaders = [
    { label: "Date", key: "date" },
    { label: "Title", key: "title" },
    { label: "Category", key: "category" },
    { label: "Amount", key: "amount" }
  ];

  const csvData = expenses.map(e => ({
    date: new Date(e.date).toLocaleDateString(),
    title: e.title,
    category: e.category,
    amount: e.amount
  }));

  if (loading) return <div>Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-panel"
      style={{ padding: '2rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '1.8rem' }}>Expense List</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="Search by title or category..." 
            className="input-field" 
            style={{ marginBottom: 0, width: '250px' }}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <CSVLink 
            data={csvData} 
            headers={csvHeaders} 
            filename={"expenses.csv"}
            className="btn btn-outline"
          >
            <Download size={18} /> Export CSV
          </CSVLink>
        </div>
      </div>

      <div className="table-container">
        <table className="expense-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.map((expense) => (
              <tr key={expense._id}>
                <td>{new Date(expense.date).toLocaleDateString()}</td>
                <td>{expense.title}</td>
                <td><span className="badge">{expense.category}</span></td>
                <td style={{ color: 'var(--secondary)', fontWeight: '600' }}>₹{expense.amount.toLocaleString()}</td>
                <td>
                  <div className="action-btns">
                    <button onClick={() => navigate(`/edit-expense/${expense._id}`)} className="btn-icon">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(expense._id)} className="btn-icon" style={{ color: 'var(--danger)' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredExpenses.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem' }}>No expenses found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ExpenseList;
