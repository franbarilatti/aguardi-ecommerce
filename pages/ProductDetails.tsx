
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import SEO from '../components/SEO';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products } = useProducts();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === Number(id));
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div className="p-10 text-center font-jakarta">Producto no encontrado.</div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert('¡Producto agregado al carrito!');
  };

  // Structured Data for Product
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": "Producto exclusivo de Aguardi. Diseño sostenible y de alta calidad.",
    "brand": {
      "@type": "Brand",
      "name": "Aguardi"
    },
    "offers": {
      "@type": "Offer",
      "url": window.location.href,
      "priceCurrency": "ARS",
      "price": product.price,
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  return (
    <div className="relative flex w-full flex-col overflow-x-hidden font-jakarta bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-white transition-colors duration-200">
      <SEO 
        title={product.name} 
        description={`Compra ${product.name} en Aguardi. Precio: $${product.price}. Envíos a todo el país.`}
        image={product.image}
        schema={productSchema}
      />
      
      {/* Content wrapper replacing previous main tag to avoid nesting issues with App layout */}
      <div className="flex h-full grow flex-col px-4 sm:px-10 lg:px-40 py-5 sm:py-8 font-jakarta">
        <div className="flex flex-col max-w-[1200px] mx-auto w-full flex-1">
          {/* Breadcrumbs */}
          <nav className="flex flex-wrap gap-2 px-0 py-2 mb-4 text-sm font-jakarta">
            <Link to="/" className="text-[#4c739a] font-medium hover:text-daily-primary hover:underline">Inicio</Link>
            <span className="text-[#4c739a] font-medium">/</span>
            <Link to="/catalog/daily" className="text-[#4c739a] font-medium hover:text-daily-primary hover:underline">Catálogo</Link>
            <span className="text-[#4c739a] font-medium">/</span>
            <span className="text-[#0d141b] dark:text-white font-semibold">{product.name}</span>
          </nav>

          {/* Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-12">
            
            {/* Left Column: Gallery */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] bg-white dark:bg-[#2a3441] rounded-2xl overflow-hidden shadow-sm group">
                <img alt={product.name} className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 cursor-zoom-in" src={product.image}/>
                <div className="absolute top-4 left-4">
                  {product.ecoFriendly && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-green-100 dark:bg-green-900/40 px-3 py-1 text-xs font-bold text-green-700 dark:text-green-300 shadow-sm border border-green-200 dark:border-green-800 font-jakarta">
                      <span className="material-symbols-outlined text-[14px]">eco</span>
                      Algodón Orgánico
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Details */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Title & Rating */}
              <div>
                <h1 className="text-[#0d141b] dark:text-white text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight mb-2 font-jakarta">{product.name}</h1>
                <p className="text-[#4c739a] dark:text-gray-400 text-base leading-relaxed font-jakarta">
                   Diseñado para durar, con materiales de alta calidad que respetan el medio ambiente.
                </p>
              </div>

              {/* Price */}
              <div className="flex flex-col gap-1 rounded-xl bg-white dark:bg-[#2a3441] p-4 border border-[#e7edf3] dark:border-gray-700">
                <span className="text-3xl font-bold text-[#0d141b] dark:text-white font-jakarta">$ {product.price.toLocaleString('es-AR')} <span className="text-lg font-medium text-[#4c739a]">ARS</span></span>
                <span className="text-xs text-green-600 dark:text-green-400 font-medium flex items-center gap-1 font-jakarta">
                  <span className="material-symbols-outlined text-[14px]">payments</span>
                  3 cuotas sin interés de $ {(product.price / 3).toLocaleString('es-AR', {maximumFractionDigits: 0})}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center rounded-xl border border-[#e7edf3] dark:border-gray-700 bg-white dark:bg-[#2a3441] h-12 w-32">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-l-xl">
                    <span className="material-symbols-outlined text-[18px]">remove</span>
                  </button>
                  <input className="w-full text-center border-none bg-transparent font-bold text-[#0d141b] dark:text-white focus:ring-0 p-0 font-jakarta" readOnly type="text" value={quantity}/>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-r-xl">
                    <span className="material-symbols-outlined text-[18px]">add</span>
                  </button>
                </div>
                <button 
                  onClick={handleAddToCart}
                  className="flex-1 h-12 rounded-xl bg-daily-primary hover:bg-blue-600 text-white font-bold text-base shadow-lg shadow-daily-primary/25 flex items-center justify-center gap-2 transition-all transform active:scale-95 font-jakarta"
                >
                  <span className="material-symbols-outlined">shopping_bag</span>
                  Agregar al Carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
