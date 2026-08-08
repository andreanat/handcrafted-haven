"use client";

import Link from "next/link";
import { useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import { products } from "@/data/products";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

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

      <SearchBar search={search} setSearch={setSearch} />

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <p
          style={{
            fontSize: "18px",
            color: "#666",
          }}
        >
          No products found.
        </p>
      )}
    </main>
  );
}