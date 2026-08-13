import Link from "next/link";
import { notFound } from "next/navigation";
import { sellers } from "@/data/sellers";
import { products } from "@/data/products";
import ProductGrid from "@/components/ProductGrid";

interface SellerPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SellerPage({
  params,
}: SellerPageProps) {
  const { id } = await params;

  const seller = sellers.find(
    (seller) => seller.id === Number(id)
  );

  if (!seller) {
    notFound();
  }

  const sellerProducts = products.filter(
    (product) => product.sellerId === seller.id
  );

  return (
    <main
      style={{
        maxWidth: "1200px",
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

      <section
        style={{
          marginTop: "60px",
          marginBottom: "70px",
          maxWidth: "750px",
        }}
      >
        <p
          style={{
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: "#777",
          }}
        >
          Artisan Profile
        </p>

        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "56px",
            fontWeight: 400,
            marginBottom: "10px",
          }}
        >
          {seller.name}
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: "#666",
          }}
        >
          {seller.craft} · {seller.location}
        </p>

        <p
          style={{
            fontSize: "20px",
            lineHeight: 1.8,
            marginTop: "30px",
          }}
        >
          {seller.story}
        </p>
      </section>

      <section>
        <h2
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "36px",
            fontWeight: 400,
            marginBottom: "30px",
          }}
        >
          Pieces by {seller.name}
        </h2>

        <ProductGrid products={sellerProducts} />
      </section>
    </main>
  );
}