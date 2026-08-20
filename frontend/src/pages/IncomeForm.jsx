import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';

const IncomeForm = () => {
  const [formData, setFormData] = useState({
    source: '',
    amount: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const payload = { ...formData, amount: Number(formData.amount) };
      await api.post('/incomes', payload);
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Something went wrong while adding income');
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
          Add Income
        </h2>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Source / Description</label>
            <input 
              type="text" 
              name="source" 
              className="input-field" 
              value={formData.source} 
              onChange={handleChange} 
              required 
              placeholder="e.g. Salary, Freelance"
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
              placeholder="e.g. 5000"
            />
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
          <button type="submit" className="btn btn-success" style={{ width: '100%' }} disabled={loading}>
            {loading ? 'Saving...' : 'Add Income'}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default IncomeForm;
