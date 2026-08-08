import Link from "next/link";
import { Product } from "@/types/Product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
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
  );
}