
import React from 'react';
import SEO from '../components/SEO';

const About: React.FC = () => {
  // Structured Data for Local Business
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "name": "Aguardi",
    "image": "https://lh3.googleusercontent.com/aida-public/AB6AXuDVp8h9dyYQiKFG9sf-5Rmrmr4u_FCq6yFMpcYAYw0AVJse4qZNUN17kzCqrkxw2FDsgSOkmNixIJeqLCvGC-KypdpJwR_XSaMy0xRPUcBo2RwTFe_kSehBJaMmh4Xb7OXGtpfnT9sNu8m_mvx5Vel7anWjlY8XnnN8GvclorMk--e7pMd7UuQqFXQohv-UlpzIE-NqrA7t9HFsmpf1QPyxcNqMhRGlt12NIyNWXNxG3X8SnRhyYdcVLPnOhe-eEPM3sd7cKV74SK74",
    "description": "Tienda de ropa infantil y de gala en Mar del Plata. Moda sostenible.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "San Martin 2236, 1º piso, local 2145",
      "addressLocality": "Mar del Plata",
      "addressRegion": "Buenos Aires",
      "postalCode": "B7600",
      "addressCountry": "AR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -38.002806,
      "longitude": -57.552945
    },
    "telephone": "+542236323624",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Friday"],
        "opens": "09:00",
        "closes": "20:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "10:00",
        "closes": "21:00"
      }
    ],
    "priceRange": "$$"
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display transition-colors duration-200">
      <SEO 
        title="Sobre Nosotros" 
        description="Conoce Aguardi en Mar del Plata. Somos tu tienda local de ropa infantil y vestimenta de fiesta. Ubicados en San Martín 2236." 
        keywords="aguardi mar del plata, tienda ropa centro, ubicacion aguardi, horario aguardi"
        schema={localBusinessSchema}
      />
      
      <main className="flex-grow px-4 sm:px-6 lg:px-8 py-10 max-w-[1200px] mx-auto w-full">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-2">Sobre Nosotros</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Conoce nuestra tienda física y nuestra historia.</p>
        </div>
        
        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Store Details & Info */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Store Identity Card */}
            <div className="bg-white dark:bg-[#1a2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-6">
              <div className="shrink-0">
                <div 
                  className="w-full sm:w-32 h-32 rounded-lg bg-cover bg-center shadow-inner" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDVp8h9dyYQiKFG9sf-5Rmrmr4u_FCq6yFMpcYAYw0AVJse4qZNUN17kzCqrkxw2FDsgSOkmNixIJeqLCvGC-KypdpJwR_XSaMy0xRPUcBo2RwTFe_kSehBJaMmh4Xb7OXGtpfnT9sNu8m_mvx5Vel7anWjlY8XnnN8GvclorMk--e7pMd7UuQqFXQohv-UlpzIE-NqrA7t9HFsmpf1QPyxcNqMhRGlt12NIyNWXNxG3X8SnRhyYdcVLPnOhe-eEPM3sd7cKV74SK74')" }}
                ></div>
              </div>
              <div className="flex flex-col justify-center flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">Aguardi</h3>
                    <p className="text-[#137fec] font-medium mb-2">Tienda de ropa infantil</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 dark:bg-yellow-900/30 dark:text-yellow-300">
                    4.5 <span className="material-symbols-outlined text-[14px]">star</span>
                  </span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                  Moda infantil innovadora y vestimenta de gala. Personalización, sostenibilidad y seguridad para toda la familia.
                </p>
                {/* Badges */}
                <div className="flex flex-wrap gap-2">
                  <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-full">
                    <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-[18px]">shopping_bag</span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Compras en tienda</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-full">
                    <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-[18px]">storefront</span>
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Retiro en tienda</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#137fec]">location_on</span>
                  Ubicación y Contacto
                </h4>
                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Dirección</p>
                      <p className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                        San Martin 2236, 1º piso, local 2145<br/>
                        B7600 Mar del Plata, Provincia de Buenos Aires
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {/* Phone */}
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Teléfono</p>
                      <a className="text-[#137fec] hover:text-blue-700 font-medium flex items-center gap-2 transition-colors" href="tel:02236323624">
                        <span className="material-symbols-outlined text-[20px]">call</span>
                        0223 632-3624
                      </a>
                    </div>
                    {/* Social */}
                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Redes Sociales</p>
                      <a className="text-[#137fec] hover:text-blue-700 font-medium flex items-center gap-2 transition-colors" href="https://instagram.com" target="_blank" rel="noreferrer">
                        <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                        instagram.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              {/* Map Visual */}
              <div className="relative h-80 w-full bg-slate-100 dark:bg-slate-800">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3143.910672727651!2d-57.552945!3d-38.002806!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584de036413a265%3A0x7d6560965b32943e!2sPeatonal%20San%20Mart%C3%ADn%202236%2C%20B7600%20Mar%20del%20Plata%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1709230000000!5m2!1ses!2sar" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Aguardi"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Right Column: Hours & Additional Info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Hours Card */}
            <div className="bg-white dark:bg-[#1a2632] rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 h-fit">
              <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-5 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#137fec]">schedule</span>
                Horarios de Atención
              </h4>
              <div className="space-y-3">
                {/* Mon - Wed */}
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Lunes</span>
                  <span className="text-slate-900 dark:text-white font-semibold">09:00 - 20:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Martes</span>
                  <span className="text-slate-900 dark:text-white font-semibold">09:00 - 20:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Miércoles</span>
                  <span className="text-slate-900 dark:text-white font-semibold">09:00 - 20:00</span>
                </div>
                {/* Thursday (Holiday) */}
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50 bg-blue-50/50 dark:bg-blue-900/10 -mx-2 px-2 rounded">
                  <div className="flex flex-col">
                    <span className="text-[#137fec] dark:text-blue-400 font-bold">Jueves</span>
                    <span className="text-[10px] uppercase tracking-wide text-blue-400 font-bold">(Navidad)</span>
                  </div>
                  <span className="text-slate-500 dark:text-slate-400 font-medium italic">Cerrado</span>
                </div>
                {/* Fri - Sun */}
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Viernes</span>
                  <span className="text-slate-900 dark:text-white font-semibold">09:00 - 21:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-50 dark:border-slate-700/50">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Sábado</span>
                  <span className="text-slate-900 dark:text-white font-semibold">10:00 - 21:00</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-600 dark:text-slate-400 font-medium">Domingo</span>
                  <span className="text-slate-900 dark:text-white font-semibold">16:00 - 20:00</span>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <span className="material-symbols-outlined text-[#137fec] text-xl mt-0.5">info</span>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Los horarios pueden variar en feriados nacionales. Te recomendamos consultar nuestras redes sociales para actualizaciones de último momento.
                  </p>
                </div>
              </div>
            </div>
            {/* Values/Commitment */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#137fec]/5 dark:bg-slate-800 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 border border-[#137fec]/10 dark:border-slate-700">
                <span className="material-symbols-outlined text-[#137fec] text-3xl">verified_user</span>
                <span className="text-sm font-bold text-slate-800 dark:text-white">Compra Segura</span>
              </div>
              <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl flex flex-col items-center justify-center text-center gap-2 border border-emerald-100 dark:border-emerald-900/30">
                <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-3xl">eco</span>
                <span className="text-sm font-bold text-slate-800 dark:text-white">Sustentable</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;
