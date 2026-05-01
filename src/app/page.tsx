import Link from 'next/link';
import { connectDB } from '@/lib/db';
import { Book } from '@/lib/models/book';
import BookCard from '@/components/BookCard';

export default async function Home() {
  let serializedBooks: Array<{
    _id: string;
    title: string;
    author: string;
    description: string;
    category: 'Story' | 'Tech' | 'Science';
    available_quantity: number;
    image_url: string;
  }> = [];

  try {
    await connectDB();
    const books = await Book.find().limit(4).lean();
    serializedBooks = books.map(book => ({
      ...book,
      _id: book._id.toString(),
    }));
  } catch (error) {
    console.log('Database not available, showing empty state');
  }

  return (
    <div className="animate-fade-in">
      <section className="hero-gradient min-h-[60vh] flex items-center justify-center text-center px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate__animated animate__fadeInUp">
            Find Your Next Read
          </h1>
          <p className="text-xl text-white/80 mb-8 animate__animated animate__fadeInUp animate__delay-1s">
            Explore our vast collection of books across various categories
          </p>
          <Link 
            href="/books" 
            className="btn btn-warning btn-lg animate__animated animate__fadeInUp animate__delay-2s"
          >
            Browse Now
          </Link>
        </div>
      </section>

      <section className="bg-yellow-400 py-3 overflow-hidden">
        <div className="whitespace-nowrap animate-marquee">
          <span className="text-lg font-bold mx-8">📚 New Arrivals</span>
          <span className="text-lg font-bold mx-8">|</span>
          <span className="text-lg font-bold mx-8">🎉 Special Discount on Memberships</span>
          <span className="text-lg font-bold mx-8">|</span>
          <span className="text-lg font-bold mx-8">📚 New Arrivals</span>
          <span className="text-lg font-bold mx-8">|</span>
          <span className="text-lg font-bold mx-8">🎉 Special Discount on Memberships</span>
        </div>
      </section>

      <section className="py-16 px-4 container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Books</h2>
        {serializedBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {serializedBooks.map((book) => (
              <BookCard key={book._id} book={book} />
            ))}
          </div>
        ) : (
          <p className="text-center text-lg text-base-content/60">
            Connect to database to see featured books
          </p>
        )}
        <div className="text-center mt-8">
          <Link href="/books" className="btn btn-outline btn-primary">
            View All Books
          </Link>
        </div>
      </section>

      <section className="bg-base-200 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Library?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body text-center">
                <div className="text-4xl mb-4">📖</div>
                <h3 className="text-xl font-bold">Vast Collection</h3>
                <p>Access thousands of books across various genres and categories</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold">Quick Borrowing</h3>
                <p>Borrow your favorite books with just a few clicks</p>
              </div>
            </div>
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body text-center">
                <div className="text-4xl mb-4">🏆</div>
                <h3 className="text-xl font-bold">Quality Service</h3>
                <p>24/7 support and regular updates to our collection</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Join Our Community</h2>
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg mb-6">
            Become a member today and enjoy exclusive benefits including early access to new arrivals,
            special discounts, and personalized recommendations.
          </p>
          <Link href="/register" className="btn btn-secondary btn-lg">
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
}