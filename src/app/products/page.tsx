import Link from "next/link";
import { products } from "@/data/products";

export default function ProductsPage() {
  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "60px auto",
        padding: "0 40px",
      }}
    >
      <Link
        href="/"
        style={{
          textDecoration: "none",
          color: "#444",
        }}
      >
        ← Back Home
      </Link>

      <h1
        style={{
          fontSize: "56px",
          margin: "40px 0",
          fontWeight: 400,
          fontFamily: "Georgia, serif",
        }}
      >
        All Products
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "30px",
        }}
      >
        {products.map((product) => (
            <Link
            key={product.id}
            href={`/products/${product.id}`}
            style={{
                textDecoration: "none",color: "inherit",
                }}
>
  <article>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                height: "350px",
                objectFit: "cover",
              }}
            />

            <h2>{product.name}</h2>

            <p>{product.category}</p>

            <p>{product.description}</p>

            <strong>${product.price}</strong>
          </article>
          </Link>
        ))}
      </div>
    </main>
  );
}