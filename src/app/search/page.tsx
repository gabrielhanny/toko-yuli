'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { useAppDispatch, useAppSelector } from '@/app/components/Redux/hook';
import { setProducts } from '@/app/components/Redux/productSlice';
import { setSearchQuery } from '@/app/components/Redux/searchSlice';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { ProductCard } from '@/app/product/componenProduct/ProductCard';
import { supabase } from '@/lib/supabaseClient';

export default function SearchPage() {
  const dispatch = useAppDispatch();
  const query = useAppSelector((state) =>
    state.search.query.trim().toLowerCase()
  );
  const products = useAppSelector((state) => state.products.products);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('Toko Yuli Product')
        .select('*');
      if (error) {
        toast.error('Gagal memuat data produk!');
      } else {
        dispatch(setProducts(data));
      }
      setLoading(false);
    };

    fetchProducts();
  }, [dispatch]);

  const handleSearch = () => {
    if (!inputValue.trim()) {
      toast.error('Ketik kata kunci dulu!');
      return;
    }
    dispatch(setSearchQuery(inputValue));
  };

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(query)
  );

  return (
    <div className='custom-container py-10'>
      <h1 className='mb-6 text-center text-2xl font-bold text-purple-800'>
        Hasil Pencarian
      </h1>

      <div className='mb-6 flex w-full max-w-full items-center gap-4'>
        <Input
          type='text'
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder='Cari produk...'
          className='h-12 flex-1 rounded-lg border border-gray-300 px-4 text-base'
        />
        <Button
          onClick={handleSearch}
          className='h-12 rounded-lg bg-purple-700 px-6 text-white hover:bg-purple-800'
        >
          Cari
        </Button>
      </div>

      {/* Hasil */}
      {loading ? (
        <p className='text-center text-gray-600'>Memuat produk...</p>
      ) : query.length === 0 ? (
        <p className='text-center text-gray-600'>
          Silakan masukkan kata kunci untuk mencari produk.
        </p>
      ) : filtered.length === 0 ? (
        <p className='text-center text-gray-600'>Produk tidak ditemukan.</p>
      ) : (
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4'>
          {filtered.map((product) => (
            <ProductCard.Root key={product.id}>
              <ProductCard.ImageBlock
                src={product.image || '/placeholder.png'}
                alt={product.name}
              />
              <ProductCard.Name>{product.name}</ProductCard.Name>
              <ProductCard.Price>
                Rp {product.price.toLocaleString('id-ID')}
              </ProductCard.Price>
              <ProductCard.Stock count={product.stock} />
              <ProductCard.AddToCartButton
                onClick={() =>
                  toast.success('Produk ditambahkan ke keranjang!')
                }
                disabled={product.stock === 0}
              />
            </ProductCard.Root>
          ))}
        </div>
      )}
    </div>
  );
}
