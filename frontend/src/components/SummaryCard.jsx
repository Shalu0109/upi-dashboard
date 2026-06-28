// SummaryCard.jsx - Displays a single category metric (income/expense/food etc.)
// Props: label, amount, color (tailwind text color class)

const SummaryCard = ({ label, amount, color = "text-gray-800" }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col gap-1 min-w-[130px]">
      <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">{label}</p>
      <p className={`text-xl font-bold ${color}`}>₹{amount.toLocaleString("en-IN")}</p>
    </div>
  );
};

export default SummaryCard;
