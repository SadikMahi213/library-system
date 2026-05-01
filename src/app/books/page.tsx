'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import BookCard from '@/components/BookCard';

interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  category: 'Story' | 'Tech' | 'Science';
  available_quantity: number;
  image_url: string;
}

const categories = ['All', 'Story', 'Tech', 'Science'];

export default function BooksPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    fetchBooks();
  }, [selectedCategory, searchTerm]);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.set('search', searchTerm);
      if (selectedCategory !== 'All') params.set('category', selectedCategory);
      
      const res = await fetch(`/api/books?${params}`);
      const data = await res.json();
      setBooks(data);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">All Books</h1>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="w-full md:w-1/4">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h3 className="font-bold text-lg mb-4">Categories</h3>
              <ul className="menu bg-base-100 p-0">
                {categories.map((cat) => (
                  <li key={cat}>
                    <a 
                      className={selectedCategory === cat ? 'active' : ''}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="w-full md:w-3/4">
          <form onSubmit={handleSearch} className="flex gap-2 mb-6">
            <input
              type="text"
              placeholder="Search by title..."
              className="input input-bordered flex-1"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Search
            </button>
          </form>

          {loading ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg"></span>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-base-content/60">No books found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}