export default function Header() {
  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #111",
        paddingBottom: "18px",
        gap: "24px",
      }}
    >
      <p
        style={{
          fontSize: "12px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        Curated by artisans
      </p>

      <h1
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "34px",
          fontWeight: 400,
          letterSpacing: "-0.03em",
          textAlign: "center",
        }}
      >
        Handcrafted Haven
      </h1>

      <p
        style={{
          fontSize: "12px",
          letterSpacing: "0.18em",
          textTransform: "uppercase",
        }}
      >
        Shop the collection
      </p>
    </header>
  );
}