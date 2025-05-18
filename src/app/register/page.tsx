'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Eye, EyeOff, Lock, Phone, User } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';

const registerSchema = z.object({
  name: z.string().min(1, 'Nama wajib diisi'),
  phone: z.string().min(9, 'Nomor tidak valid'),
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Minimal 6 karakter'),
});

type RegisterSchema = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const supabase = createClientComponentClient(); // ✅ Supabase client
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterSchema) => {
    setLoading(true);
    setError('');

    const { data: signUpData, error: signUpError } = await supabase.auth.signUp(
      {
        email: data.email,
        password: data.password,
      }
    );

    if (signUpError) {
      setError(signUpError.message);
      toast.error('Pendaftaran gagal: ' + signUpError.message);
      setLoading(false);
      return;
    }

    if (signUpData.user) {
      const { error: insertError } = await supabase
        .from('user_tokoyuli')
        .insert([
          {
            user_id: signUpData.user.id,
            name: data.name,
            phone: data.phone,
          },
        ]);

      if (insertError) {
        toast.error('Gagal menyimpan data user: ' + insertError.message);
        setLoading(false);
        return;
      }
    }

    toast.success('Akun berhasil dibuat!');
    reset();

    setTimeout(() => {
      router.push('/login');
    }, 1200);

    setLoading(false);
  };

  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 px-4'>
      <h1 className='mb-2 text-3xl font-bold text-purple-800'>
        BUAT AKUN BARU
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className='mt-6 w-full max-w-[500px] space-y-6 rounded-2xl bg-white/90 p-10 shadow-xl backdrop-blur-md'
      >
        {/* Nama */}
        <div>
          <div className='relative'>
            <User className='absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-purple-500' />
            <Input
              type='text'
              placeholder='Nama kamu'
              {...register('name')}
              className='h-12 pl-10 text-base'
            />
          </div>
          {errors.name && (
            <p className='mt-1 text-xs text-red-500'>{errors.name.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <div className='relative'>
            <User className='absolute top-1/2 left-3 h-5 w-5 -translate-y-1/2 transform text-purple-500' />
            <Input
              type='email'
              placeholder='Alamat email'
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
              className='h-12 pr-10 pl-10 text-base'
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

        {error && <p className='text-center text-sm text-red-600'>{error}</p>}

        <Button
          type='submit'
          className='h-12 w-full rounded-xl bg-purple-600 text-base text-white hover:bg-purple-700'
          loading={loading}
        >
          SIMPAN
        </Button>

        <p className='text-center text-sm'>
          Sudah punya akun?{' '}
          <Link href='/login' className='text-purple-700 underline'>
            masuk di sini
          </Link>
        </p>
      </form>
    </div>
  );
}
