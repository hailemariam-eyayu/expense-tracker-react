import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Refs for form field focus management
  const descriptionRef = useRef(null);
  const amountRef = useRef(null);
  const categoryRef = useRef(null);

  // Categories for expenses
  const categories = [
    'Food & Dining',
    'Transportation',
    'Shopping',
    'Entertainment',
    'Bills & Utilities',
    'Healthcare',
    'Education',
    'Travel',
    'Other'
  ];

  // Mock API data
  const mockExpenses = [
    {
      id: 1,
      description: 'Grocery Shopping',
      amount: 85.50,
      category: 'Food & Dining',
      date: '2024-01-08'
    },
    {
      id: 2,
      description: 'Gas Station',
      amount: 45.00,
      category: 'Transportation',
      date: '2024-01-07'
    },
    {
      id: 3,
      description: 'Netflix Subscription',
      amount: 15.99,
      category: 'Entertainment',
      date: '2024-01-06'
    },
    {
      id: 4,
      description: 'Coffee Shop',
      amount: 12.50,
      category: 'Food & Dining',
      date: '2024-01-05'
    },
    {
      id: 5,
      description: 'Electricity Bill',
      amount: 120.00,
      category: 'Bills & Utilities',
      date: '2024-01-04'
    }
  ];

  // Simulate API call to fetch expenses
  const fetchExpenses = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would be an actual API call
      // const response = await fetch('/api/expenses');
      // const data = await response.json();
      
      // Using mock data for demonstration
      setExpenses(mockExpenses);
    } catch (err) {
      setError('Failed to fetch expenses. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load expenses on component mount
  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  // Handle form input changes
  const handleInputChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  // Add new expense
  const handleAddExpense = useCallback(async (e) => {
    e.preventDefault();
    
    if (!formData.description.trim() || !formData.amount || !formData.category) {
      alert('Please fill in all fields');
      return;
    }

    const newExpense = {
      id: Date.now(),
      description: formData.description.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      date: formData.date
    };

    try {
      // In a real app, this would be an API call
      // await fetch('/api/expenses', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newExpense)
      // });

      setExpenses(prev => [newExpense, ...prev]);
      setFormData({
        description: '',
        amount: '',
        category: '',
        date: new Date().toISOString().split('T')[0]
      });

      // Focus on description field after adding
      if (descriptionRef.current) {
        descriptionRef.current.focus();
      }
    } catch (err) {
      setError('Failed to add expense. Please try again.');
    }
  }, [formData]);

  // Delete expense
  const handleDeleteExpense = useCallback(async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {
      // In a real app, this would be an API call
      // await fetch(`/api/expenses/${id}`, { method: 'DELETE' });

      setExpenses(prev => prev.filter(expense => expense.id !== id));
    } catch (err) {
      setError('Failed to delete expense. Please try again.');
    }
  }, []);

  // Filtered and sorted expenses using useMemo for performance
  const filteredAndSortedExpenses = useMemo(() => {
    let filtered = expenses;

    // Apply category filter
    if (filter !== 'all') {
      filtered = expenses.filter(expense => expense.category === filter);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'amount':
          return b.amount - a.amount;
        case 'category':
          return a.category.localeCompare(b.category);
        case 'description':
          return a.description.localeCompare(b.description);
        case 'date':
        default:
          return new Date(b.date) - new Date(a.date);
      }
    });

    return filtered;
  }, [expenses, filter, sortBy]);

  // Calculate total expenses using useMemo
  const totalExpenses = useMemo(() => {
    return filteredAndSortedExpenses.reduce((total, expense) => total + expense.amount, 0);
  }, [filteredAndSortedExpenses]);

  // Calculate expenses by category using useMemo
  const expensesByCategory = useMemo(() => {
    const categoryTotals = {};
    expenses.forEach(expense => {
      categoryTotals[expense.category] = (categoryTotals[expense.category] || 0) + expense.amount;
    });
    return categoryTotals;
  }, [expenses]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'n':
            e.preventDefault();
            if (descriptionRef.current) {
              descriptionRef.current.focus();
            }
            break;
          case 'r':
            e.preventDefault();
            fetchExpenses();
            break;
          default:
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [fetchExpenses]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Food & Dining': '🍽️',
      'Transportation': '🚗',
      'Shopping': '🛍️',
      'Entertainment': '🎬',
      'Bills & Utilities': '💡',
      'Healthcare': '🏥',
      'Education': '📚',
      'Travel': '✈️',
      'Other': '📦'
    };
    return icons[category] || '📦';
  };

  return (
    <div className="App">
      <div className="expense-tracker">
        <header className="header">
          <h1>💰 Expense Tracker</h1>
          <p>Track your expenses and manage your budget effectively</p>
        </header>

        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="summary-card total">
            <h3>Total Expenses</h3>
            <div className="amount">{formatCurrency(totalExpenses)}</div>
            <small>{filteredAndSortedExpenses.length} transactions</small>
          </div>
          <div className="summary-card average">
            <h3>Average per Transaction</h3>
            <div className="amount">
              {filteredAndSortedExpenses.length > 0 
                ? formatCurrency(totalExpenses / filteredAndSortedExpenses.length)
                : '$0.00'
              }
            </div>
            <small>Based on filtered results</small>
          </div>
          <div className="summary-card highest">
            <h3>Highest Expense</h3>
            <div className="amount">
              {filteredAndSortedExpenses.length > 0
                ? formatCurrency(Math.max(...filteredAndSortedExpenses.map(e => e.amount)))
                : '$0.00'
              }
            </div>
            <small>Single transaction</small>
          </div>
        </div>

        {/* Add Expense Form */}
        <div className="form-section">
          <h2>Add New Expense</h2>
          <form onSubmit={handleAddExpense} className="expense-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <input
                  ref={descriptionRef}
                  type="text"
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter expense description..."
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="amount">Amount</label>
                <input
                  ref={amountRef}
                  type="number"
                  id="amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="form-input"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  ref={categoryRef}
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="">Select category...</option>
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {getCategoryIcon(category)} {category}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>
            </div>
            <button type="submit" className="add-btn">
              ➕ Add Expense
            </button>
          </form>
        </div>

        {/* Filters and Controls */}
        <div className="controls-section">
          <div className="filters">
            <div className="filter-group">
              <label htmlFor="filter">Filter by Category:</label>
              <select
                id="filter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {getCategoryIcon(category)} {category}
                  </option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="sort">Sort by:</label>
              <select
                id="sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="date">Date (Newest First)</option>
                <option value="amount">Amount (Highest First)</option>
                <option value="category">Category (A-Z)</option>
                <option value="description">Description (A-Z)</option>
              </select>
            </div>
          </div>
          <button onClick={fetchExpenses} className="refresh-btn" disabled={loading}>
            {loading ? '🔄' : '🔄'} Refresh
          </button>
        </div>

        {/* Category Breakdown */}
        {Object.keys(expensesByCategory).length > 0 && (
          <div className="category-breakdown">
            <h3>Expenses by Category</h3>
            <div className="category-grid">
              {Object.entries(expensesByCategory).map(([category, amount]) => (
                <div key={category} className="category-item">
                  <div className="category-info">
                    <span className="category-icon">{getCategoryIcon(category)}</span>
                    <span className="category-name">{category}</span>
                  </div>
                  <div className="category-amount">{formatCurrency(amount)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="error-message">
            <p>❌ {error}</p>
            <button onClick={() => setError(null)} className="dismiss-btn">
              Dismiss
            </button>
          </div>
        )}

        {/* Expenses List */}
        <div className="expenses-section">
          <h2>Recent Expenses</h2>
          
          {loading ? (
            <div className="loading">
              <div className="loading-spinner"></div>
              <p>Loading expenses...</p>
            </div>
          ) : filteredAndSortedExpenses.length === 0 ? (
            <div className="empty-state">
              <p>📄 No expenses found. Add your first expense above!</p>
            </div>
          ) : (
            <div className="expenses-list">
              {filteredAndSortedExpenses.map(expense => (
                <div key={expense.id} className="expense-item">
                  <div className="expense-icon">
                    {getCategoryIcon(expense.category)}
                  </div>
                  <div className="expense-details">
                    <div className="expense-description">{expense.description}</div>
                    <div className="expense-meta">
                      <span className="expense-category">{expense.category}</span>
                      <span className="expense-date">{formatDate(expense.date)}</span>
                    </div>
                  </div>
                  <div className="expense-amount">
                    {formatCurrency(expense.amount)}
                  </div>
                  <button
                    onClick={() => handleDeleteExpense(expense.id)}
                    className="delete-btn"
                    title="Delete expense"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Keyboard Shortcuts */}
        <div className="shortcuts-info">
          <p>
            <strong>Keyboard Shortcuts:</strong> 
            Ctrl+N (New Expense) • Ctrl+R (Refresh)
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;