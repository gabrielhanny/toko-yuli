'use client';

import Image from 'next/image';

import { Button } from '@/app/components/ui/button';

type ProductCardProps = {
  children: React.ReactNode;
};

function Root({ children }: ProductCardProps) {
  return (
    <div className='mx-auto w-full max-w-[250px] rounded-xl bg-white p-3 shadow-md transition-all hover:shadow-lg'>
      {children}
    </div>
  );
}

function ImageBlock({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={250}
      height={250}
      className='mb-2 aspect-square w-full rounded-md object-cover'
    />
  );
}

function Name({ children }: { children: React.ReactNode }) {
  return (
    <h3 className='truncate text-sm font-medium text-gray-800'>{children}</h3>
  );
}

function Price({ children }: { children: React.ReactNode }) {
  return <p className='text-base font-semibold text-purple-700'>{children}</p>;
}

function Stock({ count }: { count: number }) {
  return <p className='text-xs text-gray-500'>Stok: {count}</p>;
}

function AddToCartButton({
  onClick,
  disabled,
}: {
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      className='mt-3 h-9 w-full rounded-md bg-purple-600 text-white hover:bg-purple-700'
    >
      + Keranjang
    </Button>
  );
}

// Compound Component
export const ProductCard = {
  Root,
  ImageBlock,
  Name,
  Price,
  Stock,
  AddToCartButton,
};
