'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Eye, EyeOff, Lock, Phone, User } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';

const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(9, 'Nomor tidak valid'),
  password: z.string().min(6, 'Minimal 6 karakter'),
});

type LoginSchema = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const supabase = createClientComponentClient(); // ✅ INI YANG BENAR
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginSchema) => {
    setLoading(true);
    setError('');

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (signInError) {
      setError('Email atau kata sandi salah, atau akun belum terdaftar.');
      toast.error('Gagal login: email atau kata sandi salah.');
      reset(); // 🔁 Kosongkan form
      setLoading(false);
      return;
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const userId = sessionData?.session?.user?.id;

    if (userId) {
      await supabase
        .from('user_tokoyuli')
        .update({ phone: data.phone })
        .eq('user_id', userId);
    }

    toast.success('Berhasil login! Selamat datang kembali.');
    window.location.href = '/product';
    setLoading(false);
  };

  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 px-4'>
      <Image
        src='/tokoyuli.svg'
        alt='Toko Yuli Logo'
        width={180}
        height={180}
        className='mb-4'
      />

      <div className='mb-4 text-center'>
        <h1 className='text-3xl font-bold text-purple-800'>SELAMAT DATANG.</h1>
        <p className='text-base text-purple-700'>
          Belum punya akun?{' '}
          <a href='/register' className='text-purple-800 underline'>
            buat akun
          </a>
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full max-w-[500px] space-y-8 rounded-2xl border border-red-500 bg-white/90 p-10 shadow-xl backdrop-blur-md'
      >
        {/* Email */}
        <div>
          <div className='relative'>
            <User className='absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-purple-500' />
            <Input
              type='email'
              placeholder='Email kamu'
              {...register('email')}
              className='h-12 pl-10 text-base'
            />
          </div>
          {errors.email && (
            <p className='mt-1 text-xs text-red-500'>{errors.email.message}</p>
          )}
        </div>

        {/* Nomor Telepon */}
        <div>
          <div className='relative'>
            <Phone className='absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-purple-500' />
            <Input
              type='text'
              placeholder='Nomor telepon'
              {...register('phone')}
              className='h-12 pl-10 text-base'
            />
          </div>
          {errors.phone && (
            <p className='mt-1 text-xs text-red-500'>{errors.phone.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className='relative'>
            <Lock className='absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-purple-500' />
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder='Sandi kamu'
              {...register('password')}
              className='h-12 pr-10 pl-10 text-lg'
            />
            <span
              className='absolute top-1/2 right-3 -translate-y-1/2 transform cursor-pointer text-purple-500'
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </span>
          </div>
          {errors.password && (
            <p className='mt-1 text-xs text-red-500'>
              {errors.password.message}
            </p>
          )}
        </div>

        <div className='flex items-center justify-between text-sm'>
          <label className='flex items-center gap-2'>
            <input type='checkbox' className='accent-purple-500' />
            <span className='text-base'>tetap login</span>
          </label>
          <a href='#' className='text-sm text-purple-700 underline'>
            Lupa Password
          </a>
        </div>

        {error && <p className='text-center text-sm text-red-600'>{error}</p>}

        <Button
          type='submit'
          loading={loading}
          className='h-12 w-full rounded-xl bg-purple-600 text-lg text-white hover:bg-purple-700'
        >
          MASUK
        </Button>
      </form>
    </div>
  );
}
