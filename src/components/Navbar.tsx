'use client';

import Link from 'next/link';
import { useSession, signOut } from '@/lib/auth-client';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="navbar bg-base-100 shadow-md px-4 lg:px-8 sticky top-0 z-50">
      <div className="navbar-start">
        <Link href="/" className="text-2xl font-bold text-primary">
          Library
        </Link>
      </div>
      
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <Link href="/" className="btn btn-ghost">Home</Link>
          </li>
          <li>
            <Link href="/books" className="btn btn-ghost">All Books</Link>
          </li>
          {mounted && session?.user && (
            <li>
              <Link href="/profile" className="btn btn-ghost">My Profile</Link>
            </li>
          )}
        </ul>
      </div>

      <div className="navbar-end">
        {mounted && !isPending && (
          session?.user ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline font-medium">
                {session.user.name || session.user.email}
              </span>
              <button 
                onClick={() => signOut()}
                className="btn btn-error btn-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn btn-primary">
              Login
            </Link>
          )
        )}
      </div>
    </nav>
  );
}