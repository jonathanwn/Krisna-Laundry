import React from 'react';
import { MousePointerClick, Motorbike } from 'lucide-react';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={className} 
      fill="currentColor"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>
  );
}

export function HowToOrder() {
  const steps = [
    {
      icon: <MousePointerClick className="w-8 h-8" />,
      title: 'Pilih Layanan',
      description: 'Lihat daftar layanan dan harga kami. Pilih yang paling sesuai dengan kebutuhan Anda.'
    },
    {
      icon: <WhatsAppIcon className="w-8 h-8" />,
      title: 'Pesan via WhatsApp',
      description: 'Klik tombol pesan, dan Anda akan otomatis terhubung ke pemilik laundry ini dengan detail pesanan yang sudah Anda pilih.'
    },
    {
      icon: <Motorbike className="w-8 h-8" />,
      title: 'Pickup & Antar',
      description: 'Diskusikan waktu penjemputan. Kami akan mengambil, memproses, dan mengantar kembali pakaian Anda dengan rapi, bersih dan wangi.'
    }
  ];

  return (
    <section id="how-to-order" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cara Pesan</h2>
          <p className="text-gray-600">
            Hanya butuh 3 langkah mudah untuk membebaskan Anda dari cucian.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto relative">
          {/* Connector line for desktop */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-100 -z-10"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-primary-600 shadow-[0_0_40px_rgba(20,184,166,0.1)] mb-6 border border-primary-100 group-hover:scale-110 group-hover:bg-primary-50 transition-all duration-300">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 text-left">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
