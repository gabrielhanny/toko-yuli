'use client';

import Image from 'next/image';
import { toast } from 'sonner'; // ✅ Tambahkan sonner

import {
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
} from '@/app/components/Redux/cartSlice';
import { useAppDispatch, useAppSelector } from '@/app/components/Redux/hook';
import { Button } from '@/app/components/ui/button';

export default function CartPage() {
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className='custom-container py-8'>
      <h1 className='mb-6 text-2xl font-bold text-purple-800'>
        Keranjang Belanja
      </h1>

      {cartItems.length === 0 ? (
        <p className='text-center text-gray-500'>Keranjang masih kosong.</p>
      ) : (
        <>
          <div className='space-y-4'>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className='flex flex-col items-center justify-between gap-4 rounded-lg bg-white p-4 shadow sm:flex-row md:px-6'
              >
                <div className='flex items-center gap-4'>
                  <Image
                    src={item.image || '/placeholder.png'}
                    alt={item.name}
                    width={60}
                    height={60}
                    className='rounded-md object-cover'
                  />
                  <div>
                    <h3 className='text-sm font-semibold text-gray-800'>
                      {item.name}
                    </h3>
                    <p className='text-sm text-purple-700'>
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                  <Button
                    size='sm'
                    onClick={() => {
                      dispatch(decrementQty(item.id));
                      toast.success(`Jumlah ${item.name} dikurangi`);
                    }}
                  >
                    -
                  </Button>
                  <span>{item.quantity}</span>
                  <Button
                    size='sm'
                    onClick={() => {
                      dispatch(incrementQty(item.id));
                      toast.success(`Jumlah ${item.name} ditambah`);
                    }}
                  >
                    +
                  </Button>
                  <Button
                    variant='destructive'
                    size='sm'
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      toast.error(`${item.name} dihapus dari keranjang`);
                    }}
                  >
                    Hapus
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className='mt-6 flex flex-col items-center justify-between gap-4 border-t pt-4 md:flex-row'>
            <p className='text-lg font-semibold text-purple-800'>
              Total: Rp {totalPrice.toLocaleString('id-ID')}
            </p>
            <div className='flex gap-4'>
              <Button
                variant='destructive'
                onClick={() => {
                  dispatch(clearCart());
                  toast.warning('Keranjang dikosongkan');
                }}
              >
                Kosongkan Keranjang
              </Button>
              <Button
                className='bg-purple-700 hover:bg-purple-800'
                onClick={() => toast.success('Lanjut checkout via WA')}
              >
                Checkout via WA
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
