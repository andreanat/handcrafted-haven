import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("handcraftedHaven");

    const reviews = await db
      .collection("reviews")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(reviews);
  } catch (error) {
    console.error("GET reviews error:", error);

    return NextResponse.json(
      { error: "Failed to load reviews" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const review = {
      productId: Number(body.productId),
      rating: Number(body.rating),
      text: String(body.text),
      createdAt: new Date(),
    };

    const client = await clientPromise;
    const db = client.db("handcraftedHaven");

    const result = await db
      .collection("reviews")
      .insertOne(review);

    return NextResponse.json(
      {
        ...review,
        _id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST review error:", error);

    return NextResponse.json(
      { error: "Failed to save review" },
      { status: 500 }
    );
  }
}