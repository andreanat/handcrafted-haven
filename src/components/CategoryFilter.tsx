interface CategoryFilterProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const categories = ["All", "Ceramics", "Textiles", "Woodwork"];

export default function CategoryFilter({
  selectedCategory,
  setSelectedCategory,
}: CategoryFilterProps) {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        marginBottom: "40px",
        flexWrap: "wrap",
      }}
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => setSelectedCategory(category)}
          style={{
            padding: "10px 18px",
            border:
              selectedCategory === category
                ? "2px solid #111"
                : "1px solid #ccc",
            background: selectedCategory === category ? "#111" : "#fff",
            color: selectedCategory === category ? "#fff" : "#333",
            cursor: "pointer",
            borderRadius: "999px",
            fontSize: "14px",
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}