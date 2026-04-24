import { dbConnect, Quote } from "@/src/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();
    const quotes = await Quote.find().sort({ createdAt: -1 });
    const mapped = quotes.map((q: any) => ({
      id: q._id.toString(),
      text: q.text,
      author: q.author,
      category: q.category,
      isFavorite: q.isFavorite,
      createdAt: q.createdAt,
    }));
    return NextResponse.json(mapped);
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to fetch quotes" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await dbConnect();
    const newQuote = new Quote({
      ...body,
      isFavorite: false,
      createdAt: Date.now(),
    });
    await newQuote.save();
    return NextResponse.json({
      id: newQuote._id.toString(),
      text: newQuote.text,
      author: newQuote.author,
      category: newQuote.category,
      isFavorite: newQuote.isFavorite,
      createdAt: newQuote.createdAt,
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to create quote" },
      { status: 500 },
    );
  }
}
