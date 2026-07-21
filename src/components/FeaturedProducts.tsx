const products = [
  {
    name: "Sculpted Clay Vase",
    category: "Ceramics",
    price: "$84",
    image:
      "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Woven Market Bag",
    category: "Textiles",
    price: "$62",
    image:
      "https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Organic Gold Earrings",
    category: "Jewelry",
    price: "$110",
    image:
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function FeaturedProducts() {
  return (
    <section
      style={{
        padding: "110px 48px",
        borderTop: "1px solid #111",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "end",
          gap: "24px",
          marginBottom: "48px",
        }}
      >
        <div>
          <p
            style={{
              fontSize: "12px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            Selected objects
          </p>

          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "clamp(42px, 6vw, 82px)",
              fontWeight: 400,
              lineHeight: 0.95,
              letterSpacing: "-0.05em",
            }}
          >
            The edit
          </h2>
        </div>

        <a
          href="#"
          style={{
            fontSize: "12px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            borderBottom: "1px solid #111",
            paddingBottom: "4px",
          }}
        >
          View all pieces
        </a>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "24px",
        }}
      >
        {products.map((product, index) => (
          <article key={product.name}>
            <div
              style={{
                position: "relative",
                aspectRatio: index === 1 ? "4 / 5" : "3 / 4",
                overflow: "hidden",
                background: "#ded8ce",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "start",
                gap: "20px",
                paddingTop: "16px",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    marginBottom: "8px",
                  }}
                >
                  {product.category}
                </p>

                <h3
                  style={{
                    fontFamily: "Georgia, 'Times New Roman', serif",
                    fontSize: "24px",
                    fontWeight: 400,
                  }}
                >
                  {product.name}
                </h3>
              </div>

              <p
                style={{
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                }}
              >
                {product.price}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}