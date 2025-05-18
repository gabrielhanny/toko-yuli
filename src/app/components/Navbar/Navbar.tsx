'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  toggleMobileMenu,
  closeMobileMenu,
} from '@/app/components/Redux/navbarSlice';
import { RootState } from '@/app/components/Redux/store';
import { NAV_LINKS } from '@/app/constants/navbarLinks';

export default function Navbar() {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const mobileOpen = useSelector((state: RootState) => state.navbar.mobileOpen);
  const supabase = createClientComponentClient();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session);
    };
    checkSession();
  }, [supabase]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <header className='w-full bg-purple-700 text-white shadow-md'>
      <div className='flex-between custom-container h-20 max-w-screen-xl px-4 py-8'>
        {/* Kiri (Logo) */}
        <Link
          href='/product'
          className='text-2xl font-extrabold tracking-wide whitespace-nowrap text-white'
        >
          TOKO YULI BOJA
        </Link>

        {/* Kanan (Nav desktop) */}
        <nav className='hidden items-center space-x-6 md:flex'>
          {NAV_LINKS.map((link) => {
            if (link.label === 'Login' && isLoggedIn) {
              return (
                <button
                  key='logout'
                  onClick={handleLogout}
                  className='text-sm font-medium hover:text-purple-200'
                >
                  Logout
                </button>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium hover:text-purple-200 ${
                  pathname === link.href ? 'font-semibold underline' : ''
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Tombol hamburger (mobile) */}
        <button
          className='text-white md:hidden'
          onClick={() => dispatch(toggleMobileMenu())}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className='flex flex-col items-start space-y-4 bg-white px-6 py-4 text-purple-700 md:hidden'>
          {NAV_LINKS.map((link) => {
            if (link.label === 'Login' && isLoggedIn) {
              return (
                <button
                  key='logout-mobile'
                  onClick={() => {
                    dispatch(closeMobileMenu());
                    handleLogout();
                  }}
                  className='text-sm font-medium text-red-600 hover:underline'
                >
                  Logout
                </button>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => dispatch(closeMobileMenu())}
                className={`text-sm font-medium hover:text-purple-600 ${
                  pathname === link.href ? 'font-semibold underline' : ''
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
