// TransactionCard.jsx - Renders one UPI transaction
// Shows: message, amount (green/red), category dropdown, expected savings

import CategoryDropdown from "./CategoryDropdown";

const TransactionCard = ({ transaction, onCategoryChange }) => {
  const { id, message, amount, category, expected_savings } = transaction;
  const isIncome = amount > 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex flex-col gap-2">
      {/* Top row: message + amount */}
      <div className="flex justify-between items-start">
        <p className="text-sm text-gray-800 font-medium flex-1 pr-4">{message}</p>
        <span
          className={`text-base font-bold whitespace-nowrap ${
            isIncome ? "text-green-500" : "text-red-500"
          }`}
        >
          {isIncome ? "+" : ""}₹{Math.abs(amount).toLocaleString("en-IN")}
        </span>
      </div>

      {/* Bottom row: category badge + dropdown */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400">Category:</span>
        <CategoryDropdown
          currentCategory={category}
          onChange={(newCat) => onCategoryChange(id, newCat)}
        />
      </div>

      {/* Expected savings - only shown if backend returned it */}
      {expected_savings != null && (
        <div className="mt-1 text-xs text-green-600 font-semibold">
          💰 Expected Savings: ₹{expected_savings}
        </div>
      )}
    </div>
  );
};

export default TransactionCard;
