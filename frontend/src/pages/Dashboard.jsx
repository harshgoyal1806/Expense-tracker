import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import PieChart from '../charts/PieChart';
import BarChart from '../charts/BarChart';
import LineChart from '../charts/LineChart';
import { IndianRupee, TrendingUp, TrendingDown } from 'lucide-react';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingBudget, setEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [expRes, incRes, userRes] = await Promise.all([
          api.get('/expenses'),
          api.get('/incomes'),
          api.get('/auth/me')
        ]);
        setExpenses(expRes.data);
        setIncomes(incRes.data);
        setUser(userRes.data);
        setBudgetInput(userRes.data.monthlyBudget || 0);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleUpdateBudget = async () => {
    try {
      const res = await api.put('/auth/budget', { monthlyBudget: Number(budgetInput) });
      setUser(res.data);
      setEditingBudget(false);
    } catch (err) {
      console.error(err);
    }
  };

  const totalExpense = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const totalIncome = incomes.reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;

  const thisMonthExpenses = expenses.filter(e => {
    const date = new Date(e.date);
    const now = new Date();
    return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
  }).reduce((acc, curr) => acc + curr.amount, 0);

  if (loading) return <div>Loading...</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Dashboard Overview</h2>
        <div className="glass-panel" style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block' }}>Monthly Budget</span>
            {editingBudget ? (
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                <input 
                  type="number" 
                  className="input-field" 
                  style={{ marginBottom: 0, padding: '0.25rem 0.5rem', width: '100px' }} 
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                />
                <button className="btn btn-success" style={{ padding: '0.25rem 0.5rem' }} onClick={handleUpdateBudget}>Save</button>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{(user?.monthlyBudget || 0).toLocaleString()}</span>
                <button className="btn-icon" onClick={() => setEditingBudget(true)} style={{ fontSize: '0.8rem', textDecoration: 'underline' }}>Edit</button>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="glass-panel stat-card">
          <div className="stat-title">Current Balance</div>
          <div className="stat-value" style={{ color: balance >= 0 ? 'var(--success)' : 'var(--danger)' }}>
            ₹{balance.toLocaleString()}
          </div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-title">Total Income</div>
          <div className="stat-value" style={{ color: 'var(--success)' }}>
            ₹{totalIncome.toLocaleString()}
          </div>
        </div>
        <div className="glass-panel stat-card">
          <div className="stat-title">Total Expenses</div>
          <div className="stat-value" style={{ color: 'var(--danger)' }}>
            ₹{totalExpense.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="charts-container">
        <div className="glass-panel chart-card">
          <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Category wise Breakdown</h3>
          <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
            {expenses.length > 0 ? <PieChart expenses={expenses} /> : <p>No data</p>}
          </div>
        </div>
        <div className="glass-panel chart-card">
          <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Monthly Expenses</h3>
          <div style={{ height: '300px' }}>
             {expenses.length > 0 ? <BarChart expenses={expenses} /> : <p>No data</p>}
          </div>
        </div>
      </div>

      <div className="charts-container" style={{ gridTemplateColumns: '1fr' }}>
         <div className="glass-panel chart-card">
          <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Expense Trends</h3>
          <div style={{ height: '350px' }}>
            {expenses.length > 0 ? <LineChart expenses={expenses} /> : <p>No data</p>}
          </div>
        </div>
      </div>

    </motion.div>
  );
};

export default Dashboard;
