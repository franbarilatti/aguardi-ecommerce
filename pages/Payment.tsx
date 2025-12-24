import React from 'react';
import { Link } from 'react-router-dom';

const Payment: React.FC = () => {
  return (
    <div className="bg-[#f8fafd] dark:bg-[#101922] text-slate-900 dark:text-slate-100 font-display antialiased min-h-screen">
        {/* Main Content */}
        <main className="flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
                
                {/* Left Column */}
                <div className="lg:col-span-8 flex flex-col gap-6">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center text-sm font-medium text-slate-500 dark:text-slate-400">
                        <Link className="hover:text-[#36A9E1] transition-colors" to="/checkout">Carrito</Link>
                        <span className="mx-2 text-slate-300">/</span>
                        <Link className="hover:text-[#36A9E1] transition-colors" to="/checkout">Envío</Link>
                        <span className="mx-2 text-slate-300">/</span>
                        <span className="text-[#36A9E1] font-bold">Pago</span>
                    </nav>
                    
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Pago y Revisión</h1>
                    
                    {/* Shipping Details Section */}
                    <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                        <div className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Detalles de Envío</h3>
                                <button className="flex items-center text-[#36A9E1] text-sm font-semibold hover:text-blue-600 transition-colors">
                                    <span className="material-symbols-outlined text-[18px] mr-1">edit</span>
                                    Editar
                                </button>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                                <div 
                                    className="w-full sm:w-24 h-24 bg-cover bg-center rounded-lg shrink-0 border border-slate-100 dark:border-slate-600" 
                                    style={{
                                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDpU_ZUCTzu-_-SdfnqDxmQCXAwONZSPTOMDyvud1NzXS2xhagTfUmtrvNc5lXI4Y0AYU91pcxu5ULFGp4hpObGnrV9H6AHyxkf-eDnZ1xti5Xcer1-qdbg5vaOZyjYnsRCFLSEOT0Dkb019aVDpTv42JBvHjwLN8rQzWU1DXR8GaA0hDxeu62Ajf4FhFUa3uoKRxSxbQ_2JEX-Y8YoBxZqeXLoW7_NCmEboQKc97jOIrNZIwxbIbM2uswsndyCLyBEQSDN-v0PiS7I')",
                                        backgroundColor: "#e2e8f0"
                                    }}
                                >
                                </div>
                                <div className="flex-1">
                                    <p className="text-base font-bold text-slate-900 dark:text-white">Maria Gonzales</p>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Av. Corrientes 1234, Piso 4<br/>C1043 Buenos Aires, Argentina</p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Envío Estándar</span>
                                        <span className="text-xs text-slate-400">•</span>
                                        <span className="text-xs text-slate-500 dark:text-slate-400">Llega: 24 Oct - 26 Oct</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    
                    {/* Payment Method Section */}
                    <section className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                        <div className="p-6 pb-0">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Método de Pago</h3>
                            <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-700 mb-6">
                                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium text-sm transition-colors whitespace-nowrap">
                                    <span className="material-symbols-outlined text-[20px]">credit_card</span>
                                    Tarjeta
                                </button>
                                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-[#009EE3] text-[#009EE3] font-bold text-sm whitespace-nowrap bg-[#009EE3]/5 dark:bg-[#009EE3]/10 rounded-t-lg">
                                    <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
                                    Mercado Pago
                                </button>
                                <button className="flex items-center gap-2 px-6 py-3 border-b-2 border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 font-medium text-sm transition-colors whitespace-nowrap">
                                    <span className="material-symbols-outlined text-[20px]">account_balance</span>
                                    Transferencia
                                </button>
                            </div>
                        </div>
                        
                        <div className="p-6 pt-2">
                            <div className="bg-blue-50 dark:bg-slate-700/30 rounded-lg p-5 border border-blue-100 dark:border-slate-600 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                                <div className="bg-white dark:bg-slate-800 p-2 rounded-full shadow-sm">
                                    <span className="material-symbols-outlined text-[#009EE3] text-4xl">handshake</span>
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-slate-900 dark:text-white mb-1">Pagar con Mercado Pago</h4>
                                    <p className="text-sm text-slate-600 dark:text-slate-300">
                                        Serás redirigido a Mercado Pago para completar tu compra de forma segura. Puedes usar dinero en cuenta, tarjetas guardadas o Mercado Crédito.
                                    </p>
                                </div>
                            </div>
                            
                            <div className="mt-6 space-y-3">
                                <label className="flex items-center gap-3 p-4 border border-slate-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                    <input defaultChecked className="w-4 h-4 text-[#009EE3] border-slate-300 focus:ring-[#009EE3]" name="mp-method" type="radio"/>
                                    <div className="flex-1">
                                        <span className="block font-medium text-slate-900 dark:text-white">Dinero en cuenta o Tarjetas Guardadas</span>
                                        <span className="block text-xs text-slate-500">Accede a tus medios de pago habituales</span>
                                    </div>
                                    <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                                </label>
                                <label className="flex items-center gap-3 p-4 border border-slate-200 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                    <input className="w-4 h-4 text-[#009EE3] border-slate-300 focus:ring-[#009EE3]" name="mp-method" type="radio"/>
                                    <div className="flex-1">
                                        <span className="block font-medium text-slate-900 dark:text-white">Mercado Crédito</span>
                                        <span className="block text-xs text-slate-500">Paga en cuotas sin tarjeta</span>
                                    </div>
                                    <span className="material-symbols-outlined text-slate-400">chevron_right</span>
                                </label>
                            </div>
                            
                            <div className="flex items-center mt-6">
                                <input defaultChecked className="h-4 w-4 rounded border-slate-300 text-[#36A9E1] focus:ring-[#36A9E1]" id="billing-same" name="billing-same" type="checkbox"/>
                                <label className="ml-2 block text-sm text-slate-700 dark:text-slate-300" htmlFor="billing-same">
                                    La dirección de facturación es la misma que la de envío
                                </label>
                            </div>
                        </div>
                    </section>
                    
                    {/* Security Info */}
                    <div className="bg-blue-50 dark:bg-blue-900/10 p-5 rounded-xl border border-blue-100 dark:border-blue-900/30 flex gap-4 items-start">
                        <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-full text-[#36A9E1] shrink-0">
                            <span className="material-symbols-outlined">verified_user</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1">Compra 100% Segura</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                                Utilizamos encriptación de 256 bits para proteger tus datos. 
                                Los artículos de gala incluyen nuestra <span className="font-semibold text-[#36A9E1]">Política de Devolución "Tag-On"</span>. 
                                La ropa infantil diaria cuenta con 30 días para cambios y devoluciones fáciles en todo el país.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column (Sticky Sidebar) */}
                <div className="lg:col-span-4 h-full">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 dark:border-slate-700">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Resumen del Pedido</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">3 artículos en tu carrito</p>
                            </div>
                            
                            <div className="p-6 space-y-4 max-h-[320px] overflow-y-auto custom-scrollbar">
                                {/* Item 1 */}
                                <div className="flex gap-3">
                                    <div 
                                        className="w-16 h-16 rounded-md bg-cover bg-center shrink-0 border border-slate-100 dark:border-slate-600" 
                                        style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD3ixJfDIrD5iD2ci4YO-LDGHbFP_gzuAVm3WpV6yEaEaWLc5WvH7z_8z6n0Ar28ps6-D_yOTa7L6iP3P0PHtdtMY-WoMk9TIGIH71Bv-L9uVqxj_DsFICKt_94Oha_MnzltYuzZ6b_CWINFF3LykwVWRx_-HIa3_Xyd_qKCjzjllifVNMo_S5xyIxpgyHXsQRpzWgwc91_bOvYTVKpZntlZCsS5PIM7LX6EnLKF2NFe83oLdClEfJ7Edx7hjfvWwOg7ZomsFK0ovjI')"}}
                                    ></div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">Vestido de Gala Seda - Azul Noche</h4>
                                            <span className="text-sm font-bold text-slate-900 dark:text-white ml-2">$240.000</span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Talle: M • Cant: 1</p>
                                        <p className="text-[10px] text-[#36A9E1] mt-1 font-medium">Monograma: "MG"</p>
                                    </div>
                                </div>
                                
                                {/* Item 2 */}
                                <div className="flex gap-3">
                                    <div 
                                        className="w-16 h-16 rounded-md bg-cover bg-center shrink-0 border border-slate-100 dark:border-slate-600" 
                                        style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC6hRLNYu2jVkEr-QqL_7Zdlzdov_mzxkbZEfQ4pFSlZ_8yzZNP8hORVHToMeDIlhcQOZItHwAjbzM4dQUkFHEyECnkAqvKfHYem5JzvZWASKqPIy_1pyD4GIdzqPjAD6_vY8P1ZsaCqt9w6evoWw6Iqiv-Ng0mrARerookG9G7v2efIn8PP4tt1QKfEgUsO-lOq16qDLKSjK2slkg6MeoZe4geqgRuFE9DqHpnqI87wRRsTKv0kC5C-koxFV33IcfzZ3HC_C4oYltA')"}}
                                    ></div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">Remera Algodón Niños - Dino</h4>
                                            <span className="text-sm font-bold text-slate-900 dark:text-white ml-2">$25.000</span>
                                        </div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Talle: 4T • Cant: 2</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-700 space-y-3">
                                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                                    <span>Subtotal</span>
                                    <span>$290.000</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                                    <span>Envío</span>
                                    <span className="text-green-600 dark:text-green-400 font-medium">Gratis</span>
                                </div>
                                <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
                                    <span>Impuestos (IVA incl.)</span>
                                    <span>$60.900</span>
                                </div>
                                <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                                    <span className="text-base font-bold text-slate-900 dark:text-white">Total</span>
                                    <span className="text-xl font-bold text-slate-900 dark:text-white">ARS $350.900</span>
                                </div>
                                <div className="flex items-center gap-2 mt-4 bg-green-50 dark:bg-green-900/20 p-2 rounded border border-green-100 dark:border-green-800/30">
                                    <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-sm">eco</span>
                                    <p className="text-xs text-green-800 dark:text-green-300 font-medium">Envío Carbono Neutral Incluido</p>
                                </div>
                            </div>
                            
                            <div className="p-6 pt-0 bg-slate-50 dark:bg-slate-800/50">
                                <Link to="/order-confirmation" className="w-full bg-[#009EE3] hover:bg-[#008CC9] text-white font-bold py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 text-lg">
                                    <span className="material-symbols-outlined">lock</span>
                                    Pagar con MP
                                </Link>
                                <div className="mt-4 flex flex-wrap justify-center gap-4 opacity-70 grayscale hover:grayscale-0 transition-all">
                                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold border border-slate-200 rounded px-1.5 py-0.5 bg-white dark:bg-slate-700 dark:border-slate-600">
                                        <span className="material-symbols-outlined text-sm">shield</span> SSL SECURE
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold border border-slate-200 rounded px-1.5 py-0.5 bg-white dark:bg-slate-700 dark:border-slate-600">
                                        <span className="material-symbols-outlined text-sm">verified</span> PCI DSS
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold border border-slate-200 rounded px-1.5 py-0.5 bg-white dark:bg-slate-700 dark:border-slate-600">
                                        <span className="material-symbols-outlined text-sm">gpp_good</span> NORTON
                                    </div>
                                    <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold border border-slate-200 rounded px-1.5 py-0.5 bg-white dark:bg-slate-700 dark:border-slate-600">
                                        <span className="material-symbols-outlined text-sm">qr_code_2</span> AFIP
                                    </div>
                                </div>
                                <p className="text-center text-xs text-slate-400 mt-4">Al confirmar tu pedido, aceptas nuestros Términos de Servicio y Política de Privacidad.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
};

export default Payment;