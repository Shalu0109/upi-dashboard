// CategoryDropdown.jsx - Lets user re-assign a transaction category
// On change → calls parent handler which hits PUT /transactions/:id

const CATEGORIES = ["Food", "Travel", "Salary", "Shopping", "Misc"];

const CategoryDropdown = ({ currentCategory, onChange }) => {
  return (
    <select
      value={currentCategory}
      onChange={(e) => onChange(e.target.value)}
      className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-gray-50 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-300 cursor-pointer"
    >
      {CATEGORIES.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  );
};

export default CategoryDropdown;
