import { dbConnect, Quote } from '@/src/lib/db';
import { NextResponse } from 'next/server';
export async function DELETE(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    await dbConnect();
      await Quote.findByIdAndDelete(id);
      return NextResponse.json({ success: true });

  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete quote' }, { status: 500 });
  }
}
