import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Home, List, PlusCircle } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!token) return null;

  return (
    <nav className="glass-panel navbar">
      <div className="navbar-brand">
        🚀 ExpenseTracker
      </div>
      <div className="nav-links">
        <Link to="/" className="nav-item btn"><Home size={18} /> Dashboard</Link>
        <Link to="/expenses" className="nav-item btn"><List size={18} /> Expenses</Link>
        <Link to="/add-income" className="nav-item btn" style={{ color: 'var(--success)' }}><PlusCircle size={18} /> Add Income</Link>
        <Link to="/add-expense" className="nav-item btn" style={{ color: 'var(--danger)' }}><PlusCircle size={18} /> Add Expense</Link>
        <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
