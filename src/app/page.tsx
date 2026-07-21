import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryBar from "@/components/CategoryBar";
import FeaturedProducts from "@/components/FeaturedProducts";

export default function Home() {
  return (
    <main>
      <div
        style={{
          minHeight: "100vh",
          padding: "32px 48px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Header />
        <Hero />
        <CategoryBar />
      </div>

      <FeaturedProducts />
    </main>
  );
}