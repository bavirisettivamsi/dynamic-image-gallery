export default function CategoryFilter({ categories, active, onChange }) {
  return (
    <nav className="filters" aria-label="Image categories">
      {categories.map((name) => (
        <button
          key={name}
          type="button"
          className={name === active ? 'chip active' : 'chip'}
          aria-pressed={name === active}
          onClick={() => onChange(name)}
        >
          {name}
        </button>
      ))}
    </nav>
  )
}
