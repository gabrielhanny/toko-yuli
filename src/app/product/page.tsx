'use client';

import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import UserGreeting from '@/app/components/Pages/User_Greeting';
import { addToCart } from '@/app/components/Redux/cartSlice';
import { useAppDispatch, useAppSelector } from '@/app/components/Redux/hook';
import { setProducts } from '@/app/components/Redux/productSlice';
import { ProductCard } from '@/app/product/componenProduct/ProductCard';

export default function ProductPage() {
  const supabase = createClientComponentClient();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const products = useAppSelector((state) => state.products.products);

  const [sessionChecked, setSessionChecked] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(false);

  useEffect(() => {
    const verifySessionAndFetchData = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        router.replace('/login');
        return;
      }

      setSessionChecked(true);
      setLoadingProduct(true);

      const { data: productData, error: productError } = await supabase
        .from('Toko Yuli Product')
        .select('*');

      if (!productError && productData) {
        dispatch(setProducts(productData));
      }

      setLoadingProduct(false);
    };

    verifySessionAndFetchData();
  }, [dispatch, supabase, router]);

  if (!sessionChecked) {
    return (
      <div className='p-10 text-center text-gray-700'>
        Mengecek session pengguna...
      </div>
    );
  }

  if (loadingProduct) {
    return (
      <div className='p-10 text-center text-gray-700'>Memuat produk...</div>
    );
  }

  return (
    <div className='custom-container px-4 py-8'>
      <UserGreeting />
      <h2 className='mt-6 mb-4 text-xl font-bold text-purple-800'>
        Daftar Produk
      </h2>
      <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4'>
        {products.map((product) => (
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
              onClick={() => {
                dispatch(addToCart(product));
                toast.success(`${product.name} ditambahkan ke keranjang`);
              }}
              disabled={product.stock === 0}
            />
          </ProductCard.Root>
        ))}
      </div>
    </div>
  );
}
