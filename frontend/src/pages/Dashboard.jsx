// Dashboard.jsx - Main page
// Fetches transactions + summary from backend, renders analytics + timeline

import { useEffect, useState } from "react";
import SummaryCard from "../components/SummaryCard";
import ProgressBar from "../components/ProgressBar";
import TransactionCard from "../components/TransactionCard";
import { fetchTransactions, fetchSummary, updateCategory } from "../services/api";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [txns, sum] = await Promise.all([fetchTransactions(), fetchSummary()]);
      setTransactions(txns);
      setSummary(sum);
    } catch (err) {
      console.error("Failed to load data", err);
    } finally {
      setLoading(false);
    }
  };

  // When user changes dropdown → PUT to backend → refresh summary
  const handleCategoryChange = async (id, newCategory) => {
    await updateCategory(id, newCategory);
    // Update local transaction list without full reload
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, category: newCategory } : t))
    );
    // Re-fetch summary so progress bars update
    const newSummary = await fetchSummary();
    setSummary(newSummary);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 text-lg">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">🏦</span>
        <div>
          <h1 className="text-xl font-bold text-gray-800">UPI Transaction Dashboard</h1>
          <p className="text-xs text-gray-400">Bank Statement Summary & Categorization</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">

        {/* ── ANALYTICS SECTION (sticky top) ── */}
        <div className="sticky top-0 z-10 bg-gray-50 pt-2 pb-4 space-y-4">
          {/* Income / Expense cards */}
          {summary && (
            <>
              <div className="flex gap-3 overflow-x-auto pb-1">
                <SummaryCard label="Total Income" amount={summary.total_income} color="text-green-500" />
                <SummaryCard label="Total Expense" amount={summary.total_expense} color="text-red-500" />
                <SummaryCard label="Salary" amount={summary.salary} color="text-blue-500" />
                <SummaryCard label="Food" amount={summary.food} color="text-orange-500" />
                <SummaryCard label="Travel" amount={summary.travel} color="text-purple-500" />
                <SummaryCard label="Misc" amount={summary.misc} color="text-gray-500" />
              </div>

              {/* Progress bars - width = categoryAmount / totalExpense */}
              <div className="flex flex-wrap gap-3">
                {[
                  { label: "Food & Dining", amount: summary.food },
                  { label: "Travel", amount: summary.travel },
                  { label: "Shopping", amount: summary.shopping },
                  { label: "Miscellaneous", amount: summary.misc },
                ].map(({ label, amount }) => (
                  <ProgressBar
                    key={label}
                    label={label}
                    amount={amount}
                    ratio={summary.total_expense > 0 ? amount / summary.total_expense : 0}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* ── TRANSACTION TIMELINE ── */}
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Recent Transactions ({transactions.length})
          </h2>
          <div className="space-y-3 overflow-y-auto max-h-[60vh] pr-1">
            {transactions.map((txn) => (
              <TransactionCard
                key={txn.id}
                transaction={txn}
                onCategoryChange={handleCategoryChange}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
