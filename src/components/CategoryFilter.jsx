
const categories = [
  "All",
  "Admissions",
  "Campus",
  "Research",
  "Events",
];

function CategoryFilter({ selected, setSelected }) {
  return (
    <div className="filters">
      {categories.map((cat) => (
        <button
          key={cat}
          className={selected === cat ? "active" : ""}
          onClick={() => setSelected(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;

