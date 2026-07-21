import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/data/products";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = products.find(
    (product) => product.id === Number(id)
  );

  if (!product) {
    notFound();
  }

  return (
    <main
      style={{
        maxWidth: "900px",
        margin: "60px auto",
        padding: "0 40px",
      }}
    >
      <Link
        href="/products"
        style={{
          textDecoration: "none",
          color: "#444",
        }}
      >
        ← Back to Products
      </Link>

      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          maxHeight: "550px",
          objectFit: "cover",
          marginTop: "30px",
        }}
      />

      <p
        style={{
          textTransform: "uppercase",
          letterSpacing: "2px",
          color: "#777",
          marginTop: "30px",
        }}
      >
        {product.category}
      </p>

      <h1
        style={{
          fontSize: "48px",
          fontWeight: 400,
          margin: "10px 0",
          fontFamily: "Georgia, serif",
        }}
      >
        {product.name}
      </h1>

      <p
        style={{
          fontSize: "20px",
          lineHeight: 1.8,
        }}
      >
        {product.description}
      </p>

      <h2
        style={{
          marginTop: "40px",
        }}
      >
        ${product.price}
      </h2>
    </main>
  );
}