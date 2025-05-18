'use client';

import { usePathname } from 'next/navigation';
import { Toaster } from 'sonner';

import Navbar from '@/app/components/Navbar/Navbar';

export default function BodyWithNavbar({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // Sembunyikan Navbar hanya di halaman login & register
  const hideNavbar = pathname === '/login' || pathname === '/register';

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
      <Toaster position='top-center' richColors />
    </>
  );
}
