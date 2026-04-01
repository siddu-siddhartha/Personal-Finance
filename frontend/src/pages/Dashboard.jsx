import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';
import api from '../services/api.js';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionsTable from '../components/TransactionsTable.jsx';
import FinanceNews from '../components/FinanceNews.jsx';

const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6', '#EC4899', '#06B6D4'];

export default function Dashboard() {
  const [stats, setStats] = useState({ income: 0, expense: 0, balance: 0, savings: 0 });
  const [categoryData, setCategoryData] = useState([]);
  const [dailyExpenses, setDailyExpenses] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      console.log('Fetching dashboard data...');
      const [statsRes, categoryRes, transRes] = await Promise.all([
        api.get('/analysis/stats/'),
        api.get('/analysis/category-chart/'),
        api.get('/transactions/')
      ]);
      
      console.log('Stats:', statsRes.data);
      console.log('Categories:', categoryRes.data);
      console.log('Transactions:', transRes.data);
      
      setStats(statsRes.data);
      setCategoryData(categoryRes.data.map(item => ({ name: item.category, value: parseFloat(item.total) })));
      
      // Calculate daily expenses for current month
      const currentMonth = new Date().getMonth();
      const currentYear = new Date().getFullYear();
      const dailyMap = {};
      
      transRes.data.forEach(txn => {
        if (txn.type === 'expense') {
          const txnDate = new Date(txn.date);
          if (txnDate.getMonth() === currentMonth && txnDate.getFullYear() === currentYear) {
            const day = txnDate.getDate();
            dailyMap[day] = (dailyMap[day] || 0) + parseFloat(txn.amount || 0);
          }
        }
      });
      
      // Convert to array format for chart
      const dailyData = [];
      for (let i = 1; i <= 31; i++) {
        if (dailyMap[i]) {
          dailyData.push({ day: i, expense: parseFloat(dailyMap[i].toFixed(2)) });
        }
      }
      setDailyExpenses(dailyData);
      setTransactions(transRes.data || []);
    } catch (err) {
      console.error('Dashboard data error:', err);
      console.error('Error details:', err.response?.status, err.response?.data);
      setError(`Error loading dashboard: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="p-8 text-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="inline-block">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
        <p className="mt-3 text-gray-300">Loading your dashboard...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="p-8 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="bg-red-900/30 border border-red-700 rounded-lg p-6">
        <h2 className="text-xl font-bold text-red-300 mb-2">Error Loading Dashboard</h2>
        <p className="text-red-200 mb-4">{error}</p>
        <button
          onClick={fetchData}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-white mb-2">Financial Dashboard</h2>
          <p className="text-gray-400">Track your income, expenses, and savings</p>
        </div>

        {/* Main Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Income Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-8 border-l-4 border-green-500 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">Total Income</p>
                <p className="text-3xl font-bold text-green-400">${parseFloat(stats.income || 0).toFixed(2)}</p>
              </div>
              <div className="w-14 h-14 bg-green-900/50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Spending Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-8 border-l-4 border-red-500 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">Total Spending</p>
                <p className="text-3xl font-bold text-red-400">${parseFloat(stats.expense || 0).toFixed(2)}</p>
              </div>
              <div className="w-14 h-14 bg-red-900/50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Savings Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-8 border-l-4 border-blue-500 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">Savings</p>
                <p className={`text-3xl font-bold ${stats.savings >= 0 ? 'text-blue-400' : 'text-red-400'}`}>
                  ${parseFloat(stats.savings || 0).toFixed(2)}
                </p>
              </div>
              <div className="w-14 h-14 bg-blue-900/50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Balance Card */}
          <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-8 border-l-4 border-purple-500 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm font-medium mb-1">Balance</p>
                <p className={`text-3xl font-bold ${stats.balance >= 0 ? 'text-purple-400' : 'text-red-400'}`}>
                  ${parseFloat(stats.balance || 0).toFixed(2)}
                </p>
              </div>
              <div className="w-14 h-14 bg-purple-900/50 rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h10m4 0a1 1 0 11-2 0 1 1 0 012 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Charts & Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Category Chart */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-white mb-6">Spending by Category</h3>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      nameKey="name"
                      label={{ fill: '#fff' }}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `$${value.toFixed(2)}`} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px', color: '#fff' }} />
                    <Legend wrapperStyle={{ color: '#d1d5db' }} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500">
                  <p>No expense data yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Add Transaction Form */}
          <div>
            <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-xl font-bold text-white mb-6">Add Transaction</h3>
              <TransactionForm onSuccess={fetchData} />
            </div>
          </div>
        </div>

        {/* Daily Expenses Bar Chart */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg p-6 mb-8">
          <h3 className="text-xl font-bold text-white mb-6">Daily Expenses - This Month</h3>
          {dailyExpenses.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyExpenses}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="day" stroke="#9ca3af" label={{ value: 'Day of Month', position: 'insideBottom', offset: -5, fill: '#9ca3af' }} />
                <YAxis stroke="#9ca3af" label={{ value: 'Amount ($)', angle: -90, position: 'insideLeft', fill: '#9ca3af' }} />
                <Tooltip 
                  formatter={(value) => `$${value.toFixed(2)}`}
                  contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="expense" fill="#ef4444" name="Daily Expense" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-500">
              <p>No expenses recorded yet for this month</p>
            </div>
          )}
        </div>

        {/* Finance News Section */}
        <div className="mb-8">
          <FinanceNews />
        </div>

        {/* Transactions Table */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl shadow-lg overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-600">
            <h3 className="text-2xl font-bold text-white">Recent Transactions</h3>
            <p className="text-gray-400 text-sm mt-1">All your transactions with date and time</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900 border-b border-gray-600">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">Type</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">Amount</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">Category</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">Description</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">Date & Time</th>
                  <th className="px-8 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {transactions && transactions.length > 0 ? (
                  transactions.map((txn, index) => (
                    <tr key={txn.id || index} className="border-b border-gray-700 hover:bg-gray-700/50 transition-colors">
                      <td className="px-8 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold gap-2 ${
                          txn.type === 'income' 
                            ? 'bg-green-900/50 text-green-300' 
                            : 'bg-red-900/50 text-red-300'
                        }`}>
                          {txn.type === 'income' ? (
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V9.414l-4.293 4.293a1 1 0 01-1.414-1.414L13.586 8H12z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M8 13a1 1 0 110 2H3a1 1 0 01-1-1V9a1 1 0 112 0v3.586l4.293-4.293a1 1 0 011.414 1.414L6.414 12H8z" clipRule="evenodd" />
                            </svg>
                          )}
                          {txn.type}
                        </span>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <span className={`text-sm font-bold ${
                          txn.type === 'income' ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {txn.type === 'income' ? '+' : '-'}${parseFloat(txn.amount || 0).toFixed(2)}
                        </span>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-300 font-medium">{txn.category}</span>
                      </td>
                      <td className="px-8 py-4">
                        <span className="text-sm text-gray-400">{txn.description || '-'}</span>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <span className="text-sm text-gray-400">
                          {new Date(txn.date).toLocaleDateString()} {new Date(txn.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <button
                          onClick={() => {
                            if (confirm('Delete this transaction?')) {
                              api.delete(`/transactions/${txn.id}/`).then(() => fetchData()).catch(err => alert('Failed to delete'));
                            }
                          }}
                          className="text-red-400 hover:text-red-300 hover:bg-red-900/30 px-3 py-2 rounded-lg transition-colors text-xs font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-8 py-12 text-center text-gray-400">
                      <svg className="w-12 h-12 mx-auto mb-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m0 0h6M6 12a6 6 0 11-12 0 6 6 0 0112 0z" />
                      </svg>
                      <p>No transactions yet. Add one to get started!</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
