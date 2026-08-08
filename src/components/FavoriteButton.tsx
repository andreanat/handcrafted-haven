"use client";

import { useState } from "react";

interface FavoriteButtonProps {
  productName: string;
}

export default function FavoriteButton({
  productName,
}: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setIsFavorite(!isFavorite)}
      aria-label={
        isFavorite
          ? `Remove ${productName} from favorites`
          : `Add ${productName} to favorites`
      }
      style={{
        border: "1px solid #111",
        background: isFavorite ? "#111" : "transparent",
        color: isFavorite ? "#fff" : "#111",
        borderRadius: "999px",
        padding: "8px 14px",
        cursor: "pointer",
        fontSize: "14px",
        marginTop: "16px",
      }}
    >
      {isFavorite ? "♥ Saved" : "♡ Save"}
    </button>
  );
}