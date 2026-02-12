import react from "react";

function CategoryTabs({ categories, selected, setSelected }) {
  return (
    <div className="flex overflow-x-auto whitespace-nowrap border-b bg-white">
      {categories.map((cat, index) => (
        <button
          key={index}
          onClick={() => setSelected(index)}
          className={`px-4 py-3 text-sm font-medium ${
            selected === index
              ? "border-b-2 border-red-500 text-red-500"
              : "text-gray-600"
          }`}
        >
          {cat.menu_category}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;
