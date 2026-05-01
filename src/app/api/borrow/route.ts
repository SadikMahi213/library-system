import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Book } from '@/lib/models/book';
import { auth } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: request.headers,
    });
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const { bookId } = await request.json();

    if (!bookId) {
      return NextResponse.json({ error: 'Book ID is required' }, { status: 400 });
    }

    const book = await Book.findById(bookId);
    if (!book) {
      return NextResponse.json({ error: 'Book not found' }, { status: 404 });
    }

    if (book.available_quantity <= 0) {
      return NextResponse.json({ error: 'Book not available' }, { status: 400 });
    }

    book.available_quantity -= 1;
    await book.save();

    return NextResponse.json({ success: true, message: 'Book borrowed successfully!' });
  } catch (error) {
    console.error('Error borrowing book:', error);
    return NextResponse.json({ error: 'Failed to borrow book' }, { status: 500 });
  }
}