'use client';

import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className='custom-container py-12 text-center'>
      {/* Gambar */}
      <div className='mb-8 flex justify-center'>
        <Image
          src='/about.png'
          alt='Tentang Toko Yuli'
          width={400}
          height={400}
          className='rounded-xl object-cover shadow-md'
        />
      </div>

      {/* Narasi */}
      <h1 className='mb-6 text-2xl font-bold text-purple-800'>
        Tentang Toko Yuli
      </h1>
      <p className='text-display-sm leading-relaxed text-gray-700'>
        Toko Yuli didirikan pada sekitar tahun 1980-an oleh Ibu Yulianti.
        Awalnya, toko ini hanya menjual gula pasir curah dan menerima jasa
        jahitan. Namun karena pelayanan yang baik dan harga terjangkau, toko ini
        menjadi sangat laris.
        <br />
        <br />
        Seiring waktu, banyak pelanggan yang mulai menanyakan kebutuhan pokok
        lain seperti beras, telur, dan minyak. Melihat kebutuhan tersebut, Toko
        Yuli pun mulai berkembang dan memperluas jenis produk yang dijual.
        <br />
        <br />
        Pada tahun 1990-an, Toko Yuli mulai menyewa ruko di Pasar Boja dan
        melayani pelanggan dari pagi hingga sore. Untuk memenuhi kebutuhan malam
        hari, toko juga membuka cabang di Jalan Pemuda pada sore hingga malam.
        <br />
        <br />
        Memasuki tahun 2000-an, Toko Yuli akhirnya menetap secara permanen di
        lokasi sekarang, yaitu di Jalan Pemuda 140 Boja no. WA :{' '}
        <strong> +62 881 6598 062</strong>, dan tidak lagi menyewa. Hingga kini,
        Toko Yuli tetap setia melayani kebutuhan harian masyarakat Boja dan
        sekitarnya.
      </p>
    </div>
  );
}
