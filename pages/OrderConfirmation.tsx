
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const OrderConfirmation: React.FC = () => {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, []);

  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] font-display text-[#0d141b] dark:text-white antialiased min-h-screen flex flex-col">
      <main className="flex-grow flex flex-col items-center py-8 px-4 md:px-10 lg:px-40">
        <div className="flex flex-1 justify-center w-full">
          <div className="flex flex-col max-w-[1000px] flex-1 gap-8">
            
            <section className="flex flex-col items-center text-center gap-4 py-6">
              <div className="bg-green-100 text-green-600 rounded-full p-4 mb-2">
                <span className="material-symbols-outlined text-5xl">check_circle</span>
              </div>
              <h1 className="text-[#0d141b] dark:text-white text-3xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                ¡Gracias por tu compra!
              </h1>
              <p className="text-[#4c739a] dark:text-slate-400 text-base md:text-lg font-normal leading-normal max-w-2xl">
                Hemos recibido tu pedido correctamente.
              </p>
              <div className="mt-2 flex items-center gap-2 bg-[#e7edf3] dark:bg-slate-800 px-4 py-2 rounded-lg">
                <span className="text-[#4c739a] dark:text-slate-400 text-sm font-medium">Nº de Pedido:</span>
                <span className="text-[#0d141b] dark:text-white text-base font-bold">#AG-{Math.floor(Math.random() * 10000)}</span>
              </div>
              <div className="mt-8">
                 <Link to="/" className="px-6 py-3 bg-[#137fec] text-white font-bold rounded-lg hover:bg-blue-600 transition-colors">Volver a la Tienda</Link>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderConfirmation;
