'use client';

import { useSession, signOut } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function ProfilePage() {
  const { data: session, isLoading } = useSession();
  const router = useRouter();

  if (isLoading) {
    return <div className="text-center py-20">Loading...</div>;
  }

  if (!session?.user) {
    router.push('/login');
    return null;
  }

  const user = session.user;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="card w-full max-w-2xl mx-auto bg-base-100 shadow-xl">
        <div className="card-body items-center text-center">
          <div className="avatar mb-4">
            <div className="w-32 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <Image
                src={user.image || 'https://via.placeholder.com/128'}
                alt={user.name || 'User'}
                width={128}
                height={128}
              />
            </div>
          </div>
          <h2 className="card-title text-3xl mb-2">{user.name || 'User'}</h2>
          <p className="text-xl text-base-content/70 mb-6">{user.email}</p>
          <div className="card-actions">
            <button
              className="btn btn-primary"
              onClick={() => router.push('/profile/edit')}
            >
              Update Profile
            </button>
            <button className="btn btn-error" onClick={() => signOut()}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}