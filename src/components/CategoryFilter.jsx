export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="categories">
      {categories.map((c) => (
        <button
          key={c.idCategory}
          className={active === c.strCategory ? "chip active" : "chip"}
          onClick={() => onSelect(c.strCategory)}
        >
          {c.strCategory}
        </button>
      ))}
    </div>
  );
}
