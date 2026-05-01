import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Book } from '@/lib/models/book';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search');
    const category = searchParams.get('category');

    let query: any = {};
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }
    if (category && category !== 'All') {
      query.category = category;
    }

    const books = await Book.find(query).lean();
    const serializedBooks = books.map(book => ({
      ...book,
      _id: book._id.toString(),
    }));

    return NextResponse.json(serializedBooks);
  } catch (error) {
    console.error('Error fetching books:', error);
    return NextResponse.json({ error: 'Failed to fetch books' }, { status: 500 });
  }
}