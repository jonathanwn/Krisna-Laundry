import React from 'react';
import Image from 'next/image';
import { MapPin, Clock, Phone } from 'lucide-react';

interface AboutProps {
  businessInfo: Record<string, string>;
}

export function About({ businessInfo }: AboutProps) {
  const address = 'Jl. Patih Rumbih Barat - Perum. Citra Kirana No. 12';
  const openHours = '08:00 - 22:00';
  const phone = '6282115146439';
  const formattedPhone = '0821 1514 6439';

  return (
    <section id="about" className="py-20 bg-primary-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Info */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Tentang Krisna Laundry</h2>
            <p className="text-primary-100 mb-10 text-lg leading-relaxed">
              Kami berdedikasi untuk memberikan layanan laundry terbaik dengan mengutamakan kebersihan, kerapihan, dan ketepatan waktu. Percayakan pakaian kotor Anda kepada kami, dan nikmati waktu berharga Anda untuk hal lain yang lebih penting.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-800 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Lokasi Kami</h3>
                  <a href="https://www.google.com/maps/place/2%C2%B032'24.0%22S+112%C2%B054'30.9%22E/@-2.5400007,112.9060003,870m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d-2.5400007!4d112.9085752?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="text-primary-200 hover:text-white transition-colors hover:underline decoration-primary-400/50 underline-offset-4">
                    {address}
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-800 flex items-center justify-center shrink-0">
                  <Clock className="text-primary-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Jam Operasional</h3>
                  <p className="text-primary-200">{openHours}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-800 flex items-center justify-center shrink-0">
                  <Phone className="text-primary-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">Hubungi Kami</h3>
                  <p className="text-primary-200">{formattedPhone}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Map */}
          <div className="bg-primary-800 rounded-3xl p-2 h-[400px] w-full shadow-2xl border border-primary-700/50 overflow-hidden relative group">
            <a href="https://www.google.com/maps/place/2%C2%B032'24.0%22S+112%C2%B054'30.9%22E/@-2.5400007,112.9060003,870m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d-2.5400007!4d112.9085752?hl=en&entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className="block w-full h-full relative rounded-2xl overflow-hidden">
              <Image 
                src="https://qxdstsxwakfrxusgpuvg.supabase.co/storage/v1/object/public/laundry-assets/lokasi-laundry.jpeg" 
                alt="Lokasi Krisna Laundry" 
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <div className="bg-white text-primary-900 px-6 py-3 rounded-full font-semibold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300 flex items-center gap-2">
                  <MapPin size={20} />
                  Buka di Google Maps
                </div>
              </div>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
