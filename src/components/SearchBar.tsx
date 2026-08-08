interface SearchBarProps {
  search: string;
  setSearch: (value: string) => void;
}

export default function SearchBar({
  search,
  setSearch,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "100%",
        padding: "16px",
        marginBottom: "40px",
        border: "1px solid #ccc",
        fontSize: "16px",
        outline: "none",
      }}
    />
  );
}