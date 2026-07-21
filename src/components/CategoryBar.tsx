export default function CategoryBar() {
  return (
    <nav
      aria-label="Product categories"
      style={{
        borderTop: "1px solid #111",
        paddingTop: "18px",
        display: "flex",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "16px",
        fontSize: "12px",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
      }}
    >
      <a href="#">Jewelry</a>
      <a href="#">Ceramics</a>
      <a href="#">Textiles</a>
      <a href="#">Home</a>
    </nav>
  );
}