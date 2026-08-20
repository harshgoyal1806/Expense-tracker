import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';

const ExpenseForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const categories = ['Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Health', 'Other'];

  useEffect(() => {
    if (id) {
      const fetchExpense = async () => {
        try {
          const res = await api.get('/expenses');
          const expense = res.data.find(e => e._id === id);
          if (expense) {
            setFormData({
              title: expense.title,
              amount: expense.amount,
              category: expense.category,
              date: new Date(expense.date).toISOString().split('T')[0]
            });
          }
        } catch (err) {
          console.error(err);
        }
      };
      fetchExpense();
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { ...formData, amount: Number(formData.amount) };
      if (id) {
        await api.put(`/expenses/${id}`, payload);
      } else {
        await api.post('/expenses', payload);
      }
      navigate('/expenses');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}
    >
      <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2.5rem' }}>
        <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
          {id ? 'Edit Expense' : 'Add New Expense'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input 
              type="text" 
              name="title" 
              className="input-field" 
              value={formData.title} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Groceries"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Amount</label>
            <input 
              type="number" 
              name="amount" 
              className="input-field" 
              value={formData.amount} 
              onChange={handleChange} 
              required 
              min="0"
              step="0.01"
              placeholder="e.g. 500"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select 
              name="category" 
              className="input-field" 
              value={formData.category} 
              onChange={handleChange}
              style={{ appearance: 'auto' }}
            >
              {categories.map(cat => (
                <option key={cat} value={cat} style={{ color: 'black' }}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input 
              type="date" 
              name="date" 
              className="input-field" 
              value={formData.date} 
              onChange={handleChange} 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Saving...' : (id ? 'Update Expense' : 'Save Expense')}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default ExpenseForm;
