'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

interface BorrowButtonProps {
  bookId: string;
}

export default function BorrowButton({ bookId }: BorrowButtonProps) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleBorrow = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/borrow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId }),
      });

      if (res.ok) {
        const data = await res.json();
        toast.success(data.message || 'Book borrowed successfully!');
        router.refresh();
      } else {
        const errorData = await res.json();
        toast.error(errorData.error || 'Failed to borrow book');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button 
      className="btn btn-primary btn-lg w-full"
      onClick={handleBorrow}
      disabled={loading}
    >
      {loading ? 'Processing...' : 'Borrow This Book'}
    </button>
  );
}