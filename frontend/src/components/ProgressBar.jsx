// ProgressBar.jsx - Shows category spending as a visual bar
// Width = categoryAmount / totalExpense (sent as a ratio from parent)

const ProgressBar = ({ label, amount, ratio }) => {
  // Convert ratio (0-1) to percentage width, cap at 100%
  const widthPercent = Math.min(Math.round(ratio * 100), 100);

  return (
    <div className="bg-white rounded-2xl shadow p-4 flex-1 min-w-[150px]">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-semibold text-gray-700">{label}</span>
        <span className="text-sm text-gray-500">₹{amount.toLocaleString("en-IN")}</span>
      </div>
      {/* Track */}
      <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
        {/* Fill */}
        <div
          className="h-3 bg-blue-500 rounded-full transition-all duration-500"
          style={{ width: `${widthPercent}%` }}
        />
      </div>
      <p className="text-xs text-gray-400 mt-1">{widthPercent}% of total expense</p>
    </div>
  );
};

export default ProgressBar;
