import { connectDB } from '@/lib/db';
import { Book } from '@/lib/models/book';
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Image from 'next/image';
import BorrowButton from '@/components/BorrowButton';
import { headers } from 'next/headers';

interface BookPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookPage({ params }: BookPageProps) {
  const headersList = await headers();
  const session = await auth.api.getSession({
    headers: headersList,
  });
  
  if (!session) {
    redirect('/login');
  }

  await connectDB();
  const { id } = await params;
  const book = await Book.findById(id).lean();

  if (!book) {
    return <div className="text-center py-20">Book not found</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="card lg:card-side bg-base-100 shadow-xl">
        <figure className="lg:w-1/3">
          <img
            src={book.image_url}
            alt={book.title}
            className="w-full h-96 object-cover"
          />
        </figure>
        <div className="card-body lg:w-2/3">
          <h1 className="card-title text-4xl font-bold mb-4">{book.title}</h1>
          <p className="text-xl text-base-content/70 mb-2">By {book.author}</p>
          <div className="badge badge-primary mb-4">{book.category}</div>
          <p className="mb-6">{book.description}</p>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-lg">
              Available: <span className="font-bold">{book.available_quantity}</span>
            </span>
          </div>
          <div className="card-actions">
            <BorrowButton bookId={book._id.toString()} />
          </div>
        </div>
      </div>
    </div>
  );
}