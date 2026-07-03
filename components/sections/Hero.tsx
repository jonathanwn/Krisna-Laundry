'use client';

import React from 'react';

export function Hero() {
  const handleScrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      className="relative min-h-screen flex items-center pt-24 pb-20 overflow-hidden" 
      id="beranda"
      style={{
        backgroundImage: 'url(https://qxdstsxwakfrxusgpuvg.supabase.co/storage/v1/object/public/laundry-assets/landingpage-laundry2.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark Overlay for text readability */}
      <div className="absolute inset-0 bg-slate-900/60 z-0"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight drop-shadow-xl">
            Bersih, Cepat, <br />
            Terpercaya.
          </h1>
          
          <p className="text-xl text-gray-200 mb-12 leading-relaxed drop-shadow-md max-w-2xl mx-auto">
            Solusi tepat untuk cucian menumpuk. Kami merawat pakaian Anda dengan sepenuh hati, memberikan hasil bersih maksimal dalam waktu singkat.
          </p>
          
          <button 
            onClick={handleScrollToServices}
            className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-bold text-lg transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 inline-block"
          >
            Lihat Layanan Kami
          </button>
          
        </div>
      </div>
    </section>
  );
}
