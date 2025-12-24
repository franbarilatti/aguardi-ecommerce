
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Checkout: React.FC = () => {
  const { cart, total } = useCart();
  const shippingCost = 9990;
  const tax = total * 0.21; // Example tax
  const finalTotal = total + shippingCost + tax;

  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] font-display text-[#0d141b] dark:text-white antialiased min-h-screen flex flex-col">
      <main className="flex-grow flex flex-col items-center py-6 px-4 md:px-10 lg:px-20">
        <div className="w-full max-w-7xl">
          {/* Checkout Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 text-sm md:text-base">
            <Link className="text-[#4c739a] dark:text-slate-400 hover:text-[#3EB5E8] transition-colors font-medium" to="/catalog/daily">Seguir Comprando</Link>
            <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
            <span className="text-[#3EB5E8] font-bold">Checkout</span>
          </nav>

          <div className="flex flex-col lg:flex-row gap-10">
            {/* Left Column: Forms (Simplified for brevity as logic focus is right column) */}
            <div className="flex-1 min-w-0">
               {/* ... (Existing Forms Code for Address/Shipping) ... */}
               <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm mb-6">
                 <h2 className="text-xl font-bold mb-4">Información de Envío (Simulada)</h2>
                 <p className="text-slate-500 text-sm">Al hacer clic en pagar, el pedido se procesará.</p>
               </div>
               
               <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 mt-8 mb-10">
                <Link className="flex items-center gap-2 text-[#3EB5E8] font-bold hover:underline" to="/catalog/daily">
                  <span className="material-symbols-outlined text-[20px]">arrow_back</span>
                  Volver
                </Link>
                <Link to="/order-confirmation" className="w-full sm:w-auto bg-[#3EB5E8] hover:bg-[#2DA0D1] text-white font-bold py-4 px-8 rounded-lg shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 text-center">
                  Continuar al Pago
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Order Summary (Sticky) */}
            <div className="lg:w-[380px] xl:w-[420px] flex-shrink-0">
              <div className="sticky top-24 bg-white dark:bg-[#1a2632] rounded-2xl border border-[#cfdbe7] dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-[#e7edf3] dark:border-gray-700 max-h-[320px] overflow-y-auto custom-scrollbar">
                  <h3 className="text-lg font-bold text-[#0d141b] dark:text-white mb-4">Resumen del Pedido ({cart.length})</h3>
                  
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-4 mb-6">
                      <div className="relative size-16 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600 bg-gray-50 flex-shrink-0">
                        <img className="w-full h-full object-cover" alt={item.name} src={item.image}/>
                        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-500 text-[10px] font-bold text-white shadow">{item.quantity}</span>
                      </div>
                      <div className="flex flex-1 flex-col justify-center">
                        <h4 className="text-sm font-semibold text-[#0d141b] dark:text-white leading-tight">{item.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">{item.category}</p>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm font-bold text-[#0d141b] dark:text-white">${item.price.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700 space-y-3">
                  <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#0d141b] dark:text-white">${total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                    <span>Envío</span>
                    <span className="font-medium text-[#0d141b] dark:text-white">${shippingCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                    <span>Impuestos Estimados</span>
                    <span className="font-medium text-[#0d141b] dark:text-white">${tax.toLocaleString()}</span>
                  </div>
                  <div className="pt-4 mt-2 border-t border-[#e7edf3] dark:border-gray-700 flex justify-between items-center">
                    <span className="text-base font-bold text-[#0d141b] dark:text-white">Total</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs text-slate-500">ARS</span>
                      <span className="text-xl font-bold text-[#0d141b] dark:text-white">${finalTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
