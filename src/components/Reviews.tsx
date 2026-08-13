"use client";

import { useEffect, useState } from "react";

interface Review {
  _id?: string;
  productId: number;
  rating: number;
  text: string;
  createdAt?: string;
}

interface ReviewsProps {
  productId: number;
}

export default function Reviews({ productId }: ReviewsProps) {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      try {
        const response = await fetch("/api/reviews");

        if (!response.ok) {
          throw new Error("Failed to load reviews");
        }

        const data: Review[] = await response.json();

        const productReviews = data.filter(
          (review) => review.productId === productId
        );

        setReviews(productReviews);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadReviews();
  }, [productId]);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!reviewText.trim()) {
      return;
    }

    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        productId,
        rating,
        text: reviewText,
      }),
    });

    if (!response.ok) {
      console.error("Failed to save review");
      return;
    }

    const savedReview: Review = await response.json();

    setReviews((currentReviews) => [
      savedReview,
      ...currentReviews,
    ]);

    setReviewText("");
    setRating(5);
  }

  return (
    <section
      style={{
        marginTop: "70px",
        borderTop: "1px solid #ddd",
        paddingTop: "40px",
      }}
    >
      <h2
        style={{
          fontFamily: "Georgia, serif",
          fontSize: "32px",
          fontWeight: 400,
        }}
      >
        Reviews & Ratings
      </h2>

      {loading ? (
        <p>Loading reviews...</p>
      ) : reviews.length === 0 ? (
        <p style={{ color: "#666" }}>
          No reviews yet. Be the first to review this piece.
        </p>
      ) : (
        <div style={{ margin: "30px 0" }}>
          {reviews.map((review, index) => (
            <article
              key={review._id ?? index}
              style={{
                borderBottom: "1px solid #ddd",
                padding: "20px 0",
              }}
            >
              <div
                aria-label={`${review.rating} out of 5 stars`}
                style={{
                  fontSize: "20px",
                  marginBottom: "8px",
                }}
              >
                {"★".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </div>

              <p>{review.text}</p>
            </article>
          ))}
        </div>
      )}

      <h3
        style={{
          marginTop: "40px",
          fontFamily: "Georgia, serif",
          fontSize: "24px",
          fontWeight: 400,
        }}
      >
        Leave a Review
      </h3>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          maxWidth: "600px",
        }}
      >
        <label>
          Rating
          <select
            value={rating}
            onChange={(event) =>
              setRating(Number(event.target.value))
            }
            style={{
              display: "block",
              width: "100%",
              marginTop: "8px",
              padding: "12px",
              border: "1px solid #aaa",
            }}
          >
            <option value={5}>5 stars</option>
            <option value={4}>4 stars</option>
            <option value={3}>3 stars</option>
            <option value={2}>2 stars</option>
            <option value={1}>1 star</option>
          </select>
        </label>

        <label>
          Review
          <textarea
            value={reviewText}
            onChange={(event) =>
              setReviewText(event.target.value)
            }
            placeholder="Share your thoughts about this piece..."
            rows={5}
            required
            style={{
              display: "block",
              width: "100%",
              marginTop: "8px",
              padding: "12px",
              border: "1px solid #aaa",
              resize: "vertical",
              fontFamily: "inherit",
            }}
          />
        </label>

        <button
          type="submit"
          style={{
            alignSelf: "flex-start",
            padding: "12px 24px",
            background: "#111",
            color: "#fff",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit Review
        </button>
      </form>
    </section>
  );
}