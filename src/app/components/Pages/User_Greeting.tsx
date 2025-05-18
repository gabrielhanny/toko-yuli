'use client';

import { useEffect, useState } from 'react';

import { supabase } from '@/lib/supabaseClient';

export default function UserGreeting() {
  const [name, setName] = useState('');

  useEffect(() => {
    const fetchName = async () => {
      const { data: session } = await supabase.auth.getSession();
      const userId = session?.session?.user?.id;

      if (userId) {
        const { data, error } = await supabase
          .from('user_tokoyuli')
          .select('name')
          .eq('user_id', userId)
          .single();

        if (!error && data?.name) {
          setName(data.name);
        }
      }
    };

    fetchName();
  }, []);

  if (!name) return null;

  return <p className='text-lg font-medium text-white'>Halo, {name} 👋</p>;
}
