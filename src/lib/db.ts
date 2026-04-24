import mongoose from 'mongoose';

export async function dbConnect(): Promise<void> {
  if (mongoose.connection.readyState === 1) {
    console.log("DB Connected Successfully");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI || "");
  } catch (error) {
    console.log("Datebase connection failed", error);
    process.exit(1);
  }
}

const quoteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  author: { type: String, required: true },
  category: { type: String, required: true },
  isFavorite: { type: Boolean, default: false },
  createdAt: { type: Number, default: () => Date.now() },
});

export const Quote = (mongoose.models.Quote as any) || mongoose.model('Quote', quoteSchema);

export const memoryQuotes: any[] = (global as any).memoryQuotes || [];
if (!(global as any).memoryQuotes) {
    (global as any).memoryQuotes = memoryQuotes;
}
