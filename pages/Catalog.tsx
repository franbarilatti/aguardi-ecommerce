
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import SEO from '../components/SEO';

const Catalog: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const { products } = useProducts();
  
  const isGala = type === 'gala';
  const isDaily = type === 'daily';

  const title = isGala ? 'Vestidos y Trajes de Gala' : 'Ropa Infantil y Bebés';
  const desc = isGala 
    ? 'Descubrí nuestra colección exclusiva de vestidos de noche y trajes de gala en Mar del Plata. Lujo sostenible.' 
    : 'Ropa para bebés y niños en Mar del Plata. Algodón orgánico, diseños divertidos y duraderos.';

  // Filter products based on catalog type
  const filteredProducts = products.filter(p => {
    if (isGala) return p.category.startsWith('gala') || p.category === 'accesorios';
    if (isDaily) return p.category.startsWith('daily') || p.category === 'pre-loved';
    return true; 
  });

  // --- KIDS / DAILY CATALOG VIEW (Playful Design) ---
  if (isDaily) {
    return (
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 lg:px-16 py-8">
        <SEO 
          title={title} 
          description={desc} 
          keywords="ropa bebe, ropa niños, algodon organico, mar del plata"
        />
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-6 font-medium">
          <Link to="/" className="hover:text-primary transition-colors">Inicio</Link>
          <span className="material-symbols-outlined text-[16px] text-slate-300">chevron_right</span>
          <span className="hover:text-primary transition-colors cursor-pointer">Moda</span>
          <span className="material-symbols-outlined text-[16px] text-slate-300">chevron_right</span>
          <span className="font-bold text-primary">Infantil</span>
        </nav>

        {/* Hero Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 bg-gradient-to-r from-sky-50 to-pink-50 dark:from-slate-800 dark:to-slate-800/50 p-6 rounded-2xl border border-sky-100 dark:border-slate-700">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-800 dark:text-white mb-2 font-display">Moda Infantil</h1>
            <p className="text-slate-600 dark:text-slate-300 max-w-xl">Estilos sostenibles, duraderos y divertidos para cada aventura. ¡Viste a tus pequeños con la alegría de Aguardi!</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 font-bold hidden md:block">Ordenar por:</span>
            <div className="relative group">
              <button className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm font-bold shadow-sm hover:border-primary text-slate-700 dark:text-slate-200 transition-colors">
                <span>Novedades</span>
                <span className="material-symbols-outlined text-[20px]">expand_more</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 relative">
          
          {/* Kids Filter Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-8">
            <div className="lg:hidden flex items-center justify-between bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <span className="font-bold text-slate-800 dark:text-white">Filtros</span>
              <span className="material-symbols-outlined text-primary">tune</span>
            </div>
            
            <div className="hidden lg:block space-y-8 sticky top-28">
              {/* Unisex Toggle */}
              <div className="bg-gradient-to-br from-white to-sky-50 dark:from-slate-800 dark:to-slate-800 rounded-2xl p-5 border-2 border-sky-100 dark:border-slate-700 shadow-sm">
                <label className="flex items-center justify-between cursor-pointer group select-none">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-primary/10 rounded-full text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-[22px]">face</span>
                    </div>
                    <div>
                      <span className="block font-bold text-slate-800 dark:text-white">Solo Unisex</span>
                      <span className="block text-xs font-medium text-slate-500">Estilos neutros</span>
                    </div>
                  </div>
                  <input className="w-5 h-5 rounded-md border-slate-300 text-primary focus:ring-primary/50 cursor-pointer" type="checkbox"/>
                </label>
              </div>

              {/* Categories */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white flex items-center justify-between border-b border-dashed border-slate-200 pb-2 font-display">
                    Tipo de Prenda
                    <span className="material-symbols-outlined text-[20px] text-primary">expand_less</span>
                </h3>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {['Remeras y Tops', 'Pantalones y Jeans', 'Vestidos', 'Abrigos', 'Ropa Deportiva'].map((cat, i) => (
                     <label key={i} className="flex items-center gap-3 cursor-pointer group hover:bg-slate-50 dark:hover:bg-slate-800/50 p-1.5 rounded-lg transition-colors">
                        <input className="rounded border-slate-300 text-primary focus:ring-primary w-4 h-4" type="checkbox"/>
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">{cat}</span>
                        <span className="ml-auto text-xs font-semibold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-slate-500">{Math.floor(Math.random() * 100)}</span>
                     </label>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b border-dashed border-slate-200 pb-2 font-display">Talla</h3>
                <div className="grid grid-cols-4 gap-2">
                  {['2T', '3T', '4T', '5', '6', 'S', 'M', 'L'].map((size) => (
                    <button key={size} className={`h-9 w-full rounded-lg border ${size === '4T' ? 'border-2 border-accent-purple bg-accent-purple/10 text-accent-purple' : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 hover:border-accent-purple hover:text-accent-purple'} text-xs font-bold transition-colors shadow-sm`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="space-y-4">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b border-dashed border-slate-200 pb-2 font-display">Color</h3>
                <div className="flex flex-wrap gap-3">
                  <button className="size-8 rounded-full bg-slate-900 ring-2 ring-offset-2 ring-slate-900 dark:ring-offset-background-dark shadow-sm"></button>
                  <button className="size-8 rounded-full bg-[#3EB5E8] hover:ring-2 ring-offset-2 ring-[#3EB5E8] transition-all dark:ring-offset-background-dark shadow-sm"></button>
                  <button className="size-8 rounded-full bg-[#EF6FA7] hover:ring-2 ring-offset-2 ring-[#EF6FA7] transition-all dark:ring-offset-background-dark shadow-sm"></button>
                  <button className="size-8 rounded-full bg-[#F9D94C] hover:ring-2 ring-offset-2 ring-[#F9D94C] transition-all dark:ring-offset-background-dark shadow-sm"></button>
                  <button className="size-8 rounded-full bg-[#9FCE63] hover:ring-2 ring-offset-2 ring-[#9FCE63] transition-all dark:ring-offset-background-dark shadow-sm"></button>
                  <button className="size-8 rounded-full bg-[#9B6FB5] hover:ring-2 ring-offset-2 ring-[#9B6FB5] transition-all dark:ring-offset-background-dark shadow-sm"></button>
                  <button className="size-8 rounded-full bg-white border border-slate-200 hover:ring-2 ring-offset-2 ring-slate-300 transition-all dark:ring-offset-background-dark shadow-sm"></button>
                </div>
              </div>
            </div>
          </aside>

          {/* Kids Product Grid */}
          <div className="flex-1">
             {/* Active Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-6 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700 shadow-sm">
              <span className="text-sm font-semibold text-slate-500 pl-2">Aplicados:</span>
              <div className="flex items-center gap-1 bg-accent-purple/10 border border-accent-purple/30 rounded-full px-3 py-1 text-xs font-bold text-accent-purple">
                  Talla: 4T
                  <button className="ml-1 hover:text-red-500 rounded-full hover:bg-white/50 p-0.5 transition-colors"><span className="material-symbols-outlined text-[14px]">close</span></button>
              </div>
              <button className="text-xs text-primary hover:text-primary-hover hover:underline font-bold ml-auto pr-2">Limpiar todo</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col relative">
                  <Link to={`/product/daily/${product.id}`} className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 relative mb-4 shadow-sm group-hover:shadow-md transition-shadow cursor-pointer block">
                    <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                       {/* Conditional Tags based on product props */}
                       {product.ecoFriendly && (
                        <span className="bg-accent-green/20 text-green-700 dark:text-green-300 text-[11px] uppercase font-bold px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1 backdrop-blur-md border border-accent-green/30">
                          <span className="material-symbols-outlined text-[14px]">eco</span> Sostenible
                        </span>
                       )}
                       {product.price < 30000 && (
                        <span className="bg-accent-pink text-white text-[11px] uppercase font-bold px-2.5 py-1 rounded-md shadow-sm flex items-center gap-1 border border-pink-400">
                           <span className="material-symbols-outlined text-[12px]">percent</span> Oferta
                        </span>
                       )}
                    </div>
                    <button className="absolute top-3 right-3 z-10 p-2 bg-white/90 dark:bg-slate-900/80 rounded-full text-slate-400 hover:text-accent-pink transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-200 backdrop-blur-sm shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">favorite</span>
                    </button>
                    <img 
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700" 
                        src={product.image} 
                        alt={product.name} 
                    />
                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="w-full bg-white dark:bg-slate-900 text-slate-900 dark:text-white py-3 rounded-xl font-bold text-sm shadow-lg hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2 border border-slate-100 dark:border-slate-700">
                        <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span> Agregar
                      </button>
                    </div>
                  </Link>
                  <div className="px-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <Link to={`/product/daily/${product.id}`} className="font-bold text-slate-800 dark:text-white text-lg leading-tight hover:text-primary cursor-pointer transition-colors font-display block">{product.name}</Link>
                        <p className="text-slate-500 text-sm mt-1 font-medium">{product.unisex ? 'Unisex' : 'Niños'} • {product.ecoFriendly ? 'Orgánico' : 'Duradero'}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="font-bold text-xl text-slate-900 dark:text-white">${product.price.toLocaleString('es-AR')}</span>
                        {product.price < 30000 && <span className="text-xs text-slate-400 line-through font-medium">${(product.price * 1.2).toFixed(0)}</span>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-20 flex flex-col items-center">
                <p className="text-sm font-medium text-slate-500 mb-4">Mostrando {filteredProducts.length} de {products.length} productos</p>
                <div className="w-full max-w-xs h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden mb-8">
                <div className="h-full bg-gradient-to-r from-accent-pink via-primary to-accent-green w-[35%] rounded-full"></div>
                </div>
                <button className="px-10 py-3.5 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 text-slate-800 dark:text-white font-bold rounded-xl hover:border-primary hover:text-primary transition-all shadow-sm hover:shadow-md">
                   Cargar Más Productos
                </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- GALA / ADULT CATALOG VIEW (Elegant Design) ---
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display">
      <SEO 
        title={title} 
        description={desc} 
        keywords="vestidos fiesta mar del plata, trajes hombre, alquiler trajes, gala, noche"
      />
      {/* Gala Breadcrumb */}
      <div className="bg-background-light dark:bg-background-dark border-b border-slate-100 dark:border-slate-800">
          <div className="container mx-auto max-w-7xl px-6 lg:px-12 py-4">
          <nav aria-label="Breadcrumb" className="flex text-sm font-medium text-slate-500 dark:text-slate-400">
          <ol className="flex items-center space-x-2">
          <li><Link to="/" className="hover:text-gala-primary transition-colors">Inicio</Link></li>
          <li><span className="text-slate-300 dark:text-slate-600">/</span></li>
          <li><span className="hover:text-gala-primary transition-colors cursor-pointer">Mujer</span></li>
          <li><span className="text-slate-300 dark:text-slate-600">/</span></li>
          <li aria-current="page" className="text-gala-primary font-semibold">Colección Gala</li>
          </ol>
          </nav>
          </div>
      </div>

      {/* Gala Hero */}
      <div className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Mujer elegante con vestido de gala posando contra fondo oscuro" className="h-full w-full object-cover opacity-50 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQtbC2uCZNRyqM18OW4a7THZxyNZhLaARKRASW--DZTaL9SspAz9NNG7ILLbMnuxAjIvOxUcD1NR3BgtLAA1Y1RQW1qkWpFP2DVfZTKO0x1vHhtwzugZDSgQUx20bjE7HXXQ63VTqPR8YDAGDcsdnb709jREwNUP9VuSaLbbEwGKW0BQh_cxWtnDPHalRY8Oq9hKJIQWjPP7s5FhZywkbUTDhnwhxpLj90cuqHskEyu8arYahXvltf4RN8YwuCXNZQXl55N1Wl5N-8"/>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a] via-[#0f172a]/80 to-transparent"></div>
        </div>
        <div className="relative z-10 container mx-auto max-w-7xl px-6 lg:px-12 py-20 lg:py-28 flex flex-col justify-center min-h-[450px]">
          <span className="inline-block mb-4 text-gala-yellow font-bold tracking-[0.2em] uppercase text-xs border-b-2 border-gala-yellow pb-1 w-fit">Nueva Colección 2024</span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-black tracking-tight leading-tight mb-6 max-w-3xl">
              La Colección <span className="text-transparent bg-clip-text bg-gradient-to-r from-gala-primary to-gala-pink">Gala</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-light max-w-xl mb-10 leading-relaxed">
              Elegancia atemporal para tus momentos más memorables. Descubre el lujo sostenible diseñado con propósito y seguridad.
          </p>
          <div className="flex gap-4">
            <button className="bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-full font-bold text-sm tracking-wide transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                Explorar Novedades
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-6 lg:px-12 py-12 flex flex-col lg:flex-row gap-12">
        {/* Gala Sidebar (Simplified) */}
        <aside className="w-full lg:w-1/4 shrink-0">
          <div className="sticky top-28 space-y-8">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Filtros</h3>
            <button className="text-xs text-gala-primary font-medium hover:text-gala-pink transition-colors">Limpiar todo</button>
            </div>
            {/* ... Filters content ... */}
          </div>
        </aside>

        {/* Gala Grid */}
        <main className="w-full lg:w-3/4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-sm">Mostrando <span className="font-bold text-slate-900 dark:text-white">{filteredProducts.length}</span> artículos exclusivos</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group relative flex flex-col gap-4">
                <Link to={`/product/gala/${product.id}`} className="relative w-full aspect-[3/4] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 block cursor-pointer">
                  
                  {/* Tags */}
                  <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                    {product.ecoFriendly && (
                      <span className="bg-gala-green/90 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 uppercase tracking-wide shadow-sm">
                        <span className="material-symbols-outlined text-[12px]">eco</span>
                        Sostenible
                      </span>
                    )}
                  </div>
                  
                  <img alt={product.name} className="h-full w-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-in-out" src={product.image}/>
                </Link>
                
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10px] font-bold text-gala-primary uppercase tracking-widest">Aguardi Studio</h3>
                    <span className="text-sm font-bold text-slate-900 dark:text-white">${product.price.toLocaleString('es-AR')}</span>
                  </div>
                  <Link to={`/product/gala/${product.id}`} className="text-lg font-serif font-medium text-slate-900 dark:text-white group-hover:text-gala-primary transition-colors line-clamp-1">
                      {product.name}
                  </Link>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Edición Limitada, Tallas Reales</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Catalog;
