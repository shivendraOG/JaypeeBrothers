'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { isAuthenticated, getUser, logout, onAuthChange, offAuthChange } from '@/utils/auth';
import Link from 'next/link';
import '@/styles/globals.css';

export default function RootLayout({ children }) {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const syncUser = () => {
      if (isAuthenticated()) {
        setUser(getUser());
      } else {
        setUser(null);
      }
      setIsLoading(false);
    };

    syncUser();
    onAuthChange(syncUser);

    const handleStorage = () => syncUser();
    window.addEventListener('storage', handleStorage);

    return () => {
      offAuthChange(syncUser);
      window.removeEventListener('storage', handleStorage);
    };
  }, [pathname]);

  if (isLoading) {
    return (
      <html>
        <body className="bg-gray-50">
          <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html>
      <head>
        <title>Jaypee Brothers - Prescription Management System</title>
        <meta name="description" content="Digital Prescription Management Platform" />
      </head>
      <body className="bg-gradient-to-br from-slate-50 to-slate-100">
        <nav className="bg-white shadow-md border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">JB</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">Jaypee Brothers</span>
                </Link>
              </div>
              <div className="flex items-center space-x-6">
                {user ? (
                  <>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="text-gray-900 font-medium text-sm">{user.firstName} {user.lastName}</p>
                        <p className="text-gray-500 text-xs capitalize">{user.role}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setUser(null);
                        router.push('/');
                      }}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link
                    href="/auth/login"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        </nav>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
