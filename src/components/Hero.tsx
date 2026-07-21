export default function Hero() {
  return (
    <section
      style={{
        maxWidth: "1100px",
        padding: "80px 0",
      }}
    >
      <p
        style={{
          fontSize: "12px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: "24px",
        }}
      >
        The artisan issue — 2026
      </p>

      <h2
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "clamp(64px, 10vw, 150px)",
          fontWeight: 400,
          lineHeight: 0.88,
          letterSpacing: "-0.06em",
          maxWidth: "1000px",
        }}
      >
        Objects made with intention.
      </h2>

      <p
        style={{
          marginTop: "32px",
          maxWidth: "520px",
          fontSize: "18px",
          lineHeight: 1.6,
        }}
      >
        Discover unique handcrafted treasures from independent makers and
        talented artisans around the world.
      </p>
    </section>
  );
}