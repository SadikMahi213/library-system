import Link from 'next/link';
import { IBook } from '@/lib/models/book';

interface BookCardProps {
  book: IBook;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="card book-card bg-base-100 shadow-xl transition-all duration-300">
      <figure className="h-48 overflow-hidden">
        <img
          src={book.image_url}
          alt={book.title}
          className="w-full h-full object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-lg line-clamp-1">{book.title}</h2>
        <p className="text-sm text-base-content/70">{book.author}</p>
        <div className="badge badge-outline">{book.category}</div>
        <div className="card-actions justify-end mt-2">
          <Link href={`/books/${book._id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}