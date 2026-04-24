import { dbConnect, Quote } from "@/src/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    await dbConnect();
    const quote = await Quote.findById(id);
    if (!quote)
      return NextResponse.json({ error: "Not found" }, { status: 404 });

    quote.isFavorite = !quote.isFavorite;
    await quote.save();
    return NextResponse.json({ success: true, isFavorite: quote.isFavorite });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to toggle favorite" },
      { status: 500 },
    );
  }
}
