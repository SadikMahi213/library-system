import Link from 'next/link';
import { useSession } from '@/lib/auth-client';

export default function NotFound() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body text-center">
          <div className="mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-error" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold">Page Not Found</h1>
          <p className="mb-4">We couldn't find the page you're looking for.</p>
          <div className="card-actions justify-center">
            <Link href="/" className="btn btn-primary">Go Home</Link>
            {session?.user && (
              <Link href="/books" className="btn btn-ghost ml-2">Browse Books</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}