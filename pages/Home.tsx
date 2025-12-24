
import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  return (
    <div className="flex-1">
      <SEO 
        title="Inicio" 
        description="Aguardi Mar del Plata: La mejor moda infantil diaria y trajes de gala exclusivos. Compra online o visitanos en el centro."
        keywords="moda infantil mar del plata, ropa de fiesta, trajes niños, vestidos gala"
      />
      {/* Hero Section */}
      <section className="relative w-full py-10 px-4 md:px-10 lg:px-40 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-accent-yellow/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center bg-white dark:bg-slate-800/80 rounded-3xl overflow-hidden shadow-xl shadow-primary/5 border border-white dark:border-slate-700 backdrop-blur-sm">
            <div className="flex flex-col gap-8 p-8 lg:p-14 order-2 lg:order-1 relative">
              <div className="absolute top-0 left-0 w-32 h-32 bg-secondary/5 rounded-br-full -z-10"></div>
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1 px-4 py-1.5 bg-gradient-to-r from-primary to-blue-400 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md shadow-blue-200 dark:shadow-none">
                  <span className="material-symbols-outlined text-[16px]">stars</span> Nueva Colección 2024
                </span>
                <h1 className="text-4xl lg:text-6xl font-black leading-tight tracking-tight text-slate-900 dark:text-white drop-shadow-sm font-display">
                  Estilo para <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent-purple">Cada Etapa</span>
                </h1>
                <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-md font-medium">
                  Comodidad diaria para ellos, elegancia inolvidable para vos. Descubrí nuestra colección híbrida única.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Link to="/catalog/daily" className="flex items-center gap-2 h-14 px-8 bg-secondary hover:bg-pink-600 text-white text-lg font-bold rounded-xl transition-all shadow-lg shadow-pink-500/30 transform hover:-translate-y-1">
                  <span className="material-symbols-outlined text-[22px]">child_care</span>
                  <span>Explorar Diario</span>
                </Link>
                <Link to="/catalog/gala" className="flex items-center gap-2 h-14 px-8 bg-white dark:bg-slate-700 border-2 border-slate-100 dark:border-slate-600 text-slate-800 dark:text-white hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary text-lg font-bold rounded-xl transition-all shadow-sm transform hover:-translate-y-1">
                  <span className="material-symbols-outlined text-[22px]">diamond</span>
                  <span>Explorar Gala</span>
                </Link>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[600px] w-full order-1 lg:order-2 grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-900 p-2">
              <div className="h-full w-full rounded-2xl overflow-hidden relative shadow-inner">
                <div 
                  className="h-full w-full bg-cover bg-center hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD3L-Jx0n0BQUGmZbybx6SkJ80PV0ugxZ_d2jgXncAdzRNsAwU7xHut2acOREOGrPDrgio9PcSmOpXSXJjjwJWKsuB8w-_CvR-IwEW2zxtLXm1qdl36nWXSLVPtlNP_Vnr9QS5FscvM9IaN2T3K06mtZYLmPBhyR3PKu6DyUJT1TYhw3qHP8pE-6JuxrJAuBmTgcvAcT3w6WjgDqmhW0KkH7AZWkcNrjflNnR5GpUbM6LGUElMuIiv5X4bQlYzCPiSH07OauvSMwDf9')" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>
              <div className="h-full w-full rounded-2xl overflow-hidden relative shadow-inner mt-8 lg:mt-12">
                <div 
                  className="h-full w-full bg-cover bg-center hover:scale-105 transition-transform duration-700" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDfAlGnipEK9LiBskqdgEEfPIkULSOnP-6kB54UU6yz97XCYXbUzNn7Td_ICEMP7bn85X3gcHhU-LavHbqwMv3P3RX3ET5QjmAwU4fT00ekEDCG6LZ3j7UCWYfikLaYqDcGn3Zok_SfT2XpI2gdA51lcgazIQWQTGwH8NS5YgclT_0kpDTRuIzhcQglFl-EMgR5U65sq1HFNi5iGR9rjRe7j6zoD0ziRkpry_FRNuKUC6r2Qbg7rSDhPA-0FkG1lh604oIj1qjryUA9')" }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-slate-800 p-3 rounded-full shadow-xl z-10 animate-bounce">
                <span className="material-symbols-outlined text-4xl text-accent-yellow">celebration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 md:px-10 lg:px-40 bg-white/50 dark:bg-background-dark/50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-12">
            <div className="text-center md:text-left max-w-2xl mx-auto md:mx-0">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 relative inline-block font-display">
                ¿Por qué elegir Aguardi?
                <span className="absolute -bottom-2 left-0 w-full h-2 bg-primary/20 rounded-full"></span>
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg mt-4">Viví lo mejor de ambos mundos con nuestro enfoque único de la moda, combinando diversión, durabilidad y lujo.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 hover:shadow-xl hover:shadow-accent-green/10 transition-all duration-300 hover:-translate-y-2">
                <div className="size-16 rounded-2xl bg-accent-green/10 flex items-center justify-center text-accent-green mb-6 transform rotate-3 hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-4xl">eco</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-display">Moda Sostenible</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Materiales que cuidan el planeta. Plantamos un árbol por cada compra de gala.</p>
              </div>
              <div className="flex flex-col p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2">
                <div className="size-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 transform -rotate-3 hover:-rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-4xl">checkroom</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-display">Personalización</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Ajustes a medida y estilos curados. Personalización para el look de noche perfecto.</p>
              </div>
              <div className="flex flex-col p-8 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-800 hover:shadow-xl hover:shadow-accent-purple/10 transition-all duration-300 hover:-translate-y-2">
                <div className="size-16 rounded-2xl bg-accent-purple/10 flex items-center justify-center text-accent-purple mb-6 transform rotate-3 hover:rotate-6 transition-transform">
                  <span className="material-symbols-outlined text-4xl">lock</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 font-display">Compra Segura</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">Seguridad de grado bancario para tu tranquilidad en cada transacción.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 px-4 md:px-10 lg:px-40 bg-slate-50 dark:bg-background-dark">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white font-display">Explorar Colecciones</h2>
            <Link to="/catalog/gala" className="text-secondary font-bold hover:text-pink-600 flex items-center gap-1 group transition-colors">
              Ver todo <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Link to="/catalog/daily" className="group flex flex-col gap-4 relative">
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-200 relative shadow-md">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEHnsXJil7jomaK0smkRzZpJlj2w-PXqM_UYQFcbK7Qo16oezNcaO0tCXyGEIx5mwYzJeD6jBAQK6swhYdXWj9lnMGXiJiey9yGUDJeRof6oXOzAZa2lBhhwIBj1R65Ykrv3TSihwZWLRUpXQ8SsI-O1NHZxf23fBhyb7GDBBEuRjx969n9NQWcdrwBq1DR9HZOBQyN6BeZByCIL1hZ4v9IZq5MxraZ9IhJ-nwFPpdf3k3cj--XgJ8Oa0NCLqMJ-58I-0oOrJmI1Qa')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute top-3 right-3 bg-white text-xs font-bold px-2 py-1 rounded shadow-sm text-slate-900">Desde $15.000 ARS</div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-slate-900 dark:text-white font-bold text-lg group-hover:text-primary transition-colors font-display">Recién Nacidos</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">0 - 24 Meses</p>
              </div>
            </Link>
            <Link to="/catalog/daily" className="group flex flex-col gap-4 relative">
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-200 relative shadow-md">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAbbnXTrsOUA7joeGaHCmgA7qALJATK0JTkFpC6dPmMge2RHaKV7SGsCg8vm11K-3H1FX-ZFZdzYDJv2rC4pG8fcsM1IntklDo27-FNPPf_JaX-McHjD8gd4RBe7gMRfP_QPb6eTU3RWGDll0AEuKDFs9EAlPHnHQkkJZWiFQv-9l9PFBOFDHF0jaI2TsmuFoz_Lwg1JztbL0ehr2dvshs8YmzC1-ey1l79ySqiSIGH56s0vvrj3eKZ3DMvtU6U8fmaro9Ps512ZkDE')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute top-3 right-3 bg-white text-xs font-bold px-2 py-1 rounded shadow-sm text-slate-900">Desde $22.000 ARS</div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-slate-900 dark:text-white font-bold text-lg group-hover:text-primary transition-colors font-display">Moda Infantil</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">2 - 6 Años</p>
              </div>
            </Link>
            <Link to="/catalog/gala" className="group flex flex-col gap-4 relative">
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-200 relative shadow-md">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAk-BFn7A2F-7WhNvQGUulTCgiH1OAxYB34YdAZiTrQcUraxEexjy71l7SrW8g-5vO46FLG3I-t5DQXZ2Yw--JyQmj2tVtsfwDCZiBv_QaEie4j10Cyt4rzkb-cFCANY1izmJ9QbQct7VB37olcm-Ur5qVcMno5_vH9Lqp354ghUeQFEmf0yLFIvOT-EH2L9CxRN_ryTyDYnzT2cPi-H_uy_IfADBhY0_iLnRi7difkmRdJjahApIxpdYzu6AoAnl3i37ja_K-CMPcr')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute top-3 right-3 bg-white text-xs font-bold px-2 py-1 rounded shadow-sm text-slate-900">Desde $120.000 ARS</div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-slate-900 dark:text-white font-bold text-lg group-hover:text-primary transition-colors font-display">Vestidos de Gala</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Elegancia Femenina</p>
              </div>
            </Link>
            <Link to="/catalog/gala" className="group flex flex-col gap-4 relative">
              <div className="aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-200 relative shadow-md">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBGR9UwkQfGfMv0l0FeG_2B7Plab0Rx6wQo1CCF1q8qka46MmvudyAabmDCw-a9SyIhKgfJBibqyFgic-Qk213nhTWgBXEbz2JTO3YHIJxOX_aaH1Dqx4CPzw-dFQWKNKLIfHAfoGJUHu8jpSog5hmWj6dbI014aMIYNGKJaiOdx8zs2gppm1E61_BXy9Tk6EDRGk_d9WsTy-WF3-CQ2g9e3y9sUisVKPMrhUQ-FgYN0u5SYT4shdUt6UsZy7cenqtYWjVpl51Huy7b')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <div className="absolute top-3 right-3 bg-white text-xs font-bold px-2 py-1 rounded shadow-sm text-slate-900">Desde $150.000 ARS</div>
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-slate-900 dark:text-white font-bold text-lg group-hover:text-primary transition-colors font-display">Trajes y Smokings</h3>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Gala Masculina</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Sustainability Mission */}
      <section className="mt-12 py-20 px-4 md:px-10 bg-gradient-to-br from-teal-800 via-emerald-800 to-green-900 rounded-none md:rounded-[3rem] mx-0 md:mx-10 lg:mx-40 text-white text-center relative overflow-hidden shadow-2xl">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }}></div>
        <div className="absolute -right-20 -bottom-20 text-white opacity-5">
          <span className="material-symbols-outlined text-[400px]">forest</span>
        </div>
        <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-8">
          <div className="size-20 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md mb-2">
            <span className="material-symbols-outlined text-5xl text-emerald-100">forest</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight font-display">Moda con Futuro</h2>
          <p className="text-emerald-50 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
            En Aguardi, creemos en verte bien mientras hacés el bien. Por cada compra de Gala, plantamos un árbol para compensar nuestra huella de carbono.
          </p>
          <Link to="/community" className="mt-4 bg-white text-teal-900 px-10 py-4 rounded-full font-bold hover:bg-emerald-50 hover:scale-105 transition-all shadow-lg text-lg">
            Conocé Nuestra Misión
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
