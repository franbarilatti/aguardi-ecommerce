import React from 'react';
import { Link } from 'react-router-dom';

const AdminSettings: React.FC = () => {
  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-[#0d141b] dark:text-[#e0e0e0] font-display antialiased overflow-hidden h-screen flex w-full transition-colors duration-200">
      {/* Sidebar */}
      <aside className="w-[280px] bg-white dark:bg-[#1a2634] border-r border-[#e7edf3] dark:border-[#2d3a4b] flex flex-col justify-between shrink-0 transition-all duration-300">
        <div className="flex flex-col h-full">
          <div className="p-6 pb-2">
            <div className="flex gap-3 items-center mb-8">
              <div 
                className="bg-center bg-no-repeat bg-cover rounded-xl size-10 shrink-0 shadow-sm" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDr3vNVuOgLjD5mMGaY6mY4CiXJKbvPfbT1dHCB6Rc3RP-JmOaP_z92LAa6N1SPIu2l3uytWoq13UjKaiycHtmJJcd00P-YbtQ3tmrd2w_VtzCdY1e821xeI4KWaAANzjNcodw3KlNBFwQFADzESWcAKfAkUgWfvVVE6osytwSSGqReJ-5AmcVsUbLBgDEh9QZ0y9m_0ZvguE7aDpmS0pF-GeJO6mOIhfrx8Akjws-0tArVZl8eqqXFSwrP3cp6YrOZOpaUMYeV51Da")'}}
              ></div>
              <div className="flex flex-col">
                <h1 className="text-[#0d141b] dark:text-white text-lg font-bold leading-tight">Aguardi Admin</h1>
                <p className="text-[#4c739a] text-xs font-normal">Panel de Control</p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <Link to="/admin" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">grid_view</span>
                <span className="text-sm font-medium">Dashboard</span>
              </Link>
              <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-[24px]">shopping_bag</span>
                <span className="text-sm font-medium">Órdenes</span>
              </a>
              <Link to="/admin/products" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">inventory_2</span>
                <span className="text-sm font-medium">Inventario</span>
              </Link>
              <Link to="/admin/users" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">group</span>
                <span className="text-sm font-medium">Usuarios</span>
              </Link>
              <Link to="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#137fec]/10 text-[#137fec] dark:bg-[#137fec]/20 dark:text-blue-300 transition-colors">
                <span className="material-symbols-outlined text-[24px] fill-1">settings</span>
                <span className="text-sm font-medium">Configuración</span>
              </Link>
            </div>
          </div>
          <div className="p-4 border-t border-[#e7edf3] dark:border-[#2d3a4b]">
            <div className="flex items-center gap-3 px-3 py-2">
              <div 
                className="bg-center bg-no-repeat bg-cover rounded-full size-8 shrink-0" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBmm7cIuMjD8wmISQHZ8n5-m-Fkivgxxb93a9KVMNuou-M7L2c-LS5Gzl8SHWUAV5HwNGtrstIoULBo133Ft4MXz0gfsEMO0cCsiK39ZED5wFkQ-1EILl59qwUzgBBdS2Nufr0kFChvukBFkJQkNf9SxzTonStD-sD6b5z0us3xKLE58eBQE-l3s2r4zZU9NfI-RWroAdZBfJb1mIbYbaxZy2ZW-JY2qXHQ-DCrj-GaBq8bVQWluig3NaR6ysD89QxgSNPyCGu_2XE7")'}}
              ></div>
              <div className="flex flex-col overflow-hidden">
                <p className="text-[#0d141b] dark:text-white text-sm font-medium truncate">Admin Usuario</p>
                <p className="text-[#4c739a] text-xs truncate">admin@aguardi.com</p>
              </div>
              <button className="ml-auto text-[#4c739a] hover:text-[#0d141b] dark:hover:text-white">
                <span className="material-symbols-outlined text-[20px]">logout</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-colors">
        <header className="h-16 bg-white dark:bg-[#1a2634] border-b border-[#e7edf3] dark:border-[#2d3a4b] flex items-center justify-between px-8 shrink-0 z-10 transition-colors">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-[#4c739a]">
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div className="flex items-center text-[#4c739a] text-sm">
              <Link to="/admin" className="hover:text-[#137fec] cursor-pointer transition-colors">Inicio</Link>
              <span className="mx-2">/</span>
              <span className="text-[#0d141b] dark:text-white font-medium">Configuración</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[#4c739a] hover:bg-[#f0f4f8] dark:hover:bg-[#253241] rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a2634]"></span>
            </button>
            <button className="p-2 text-[#4c739a] hover:bg-[#f0f4f8] dark:hover:bg-[#253241] rounded-full transition-colors">
              <span className="material-symbols-outlined">help</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#f6f7f8] dark:bg-[#101922] p-8 transition-colors">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-6 pb-10">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap justify-between items-end gap-4">
                <div>
                  <h2 className="text-[#0d141b] dark:text-white text-3xl font-bold tracking-tight">Configuración General</h2>
                  <p className="text-[#4c739a] text-base mt-1">Administra los parámetros globales de la tienda Aguardi, integraciones y preferencias.</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              
              {/* General Store Card */}
              <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col transition-colors">
                <div className="p-6 border-b border-[#e7edf3] dark:border-[#2d3a4b] flex justify-between items-center">
                  <h3 className="text-[#0d141b] dark:text-white text-lg font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#137fec]">storefront</span>
                    General de la Tienda
                  </h3>
                  <button className="text-[#137fec] hover:text-[#0e5eb0] text-sm font-medium transition-colors">Guardar Cambios</button>
                </div>
                <div className="p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#0d141b] dark:text-white">Nombre de la Tienda</label>
                    <input className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors" type="text" defaultValue="Aguardi Oficial"/>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-[#0d141b] dark:text-white">Moneda Principal</label>
                      <select className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors">
                        <option value="ARS">Peso Argentino (ARS)</option>
                        <option value="USD">Dólar Estadounidense (USD)</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-[#0d141b] dark:text-white">Zona Horaria</label>
                      <select className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors">
                        <option value="ART">Buenos Aires (GMT-3)</option>
                        <option value="UTC">UTC</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#0d141b] dark:text-white">Email de Soporte</label>
                    <input className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors" type="email" defaultValue="contacto@aguardi.com"/>
                    <p className="text-xs text-[#4c739a]">Este email será visible en los correos transaccionales.</p>
                  </div>
                  <div className="flex flex-col gap-2 pt-2">
                    <label className="text-sm font-medium text-[#0d141b] dark:text-white">Modo Mantenimiento</label>
                    <div className="flex items-center justify-between p-3 border border-[#cfdbe7] dark:border-[#405166] rounded-lg bg-gray-50 dark:bg-[#1e2a38] transition-colors">
                      <span className="text-sm text-[#4c739a]">Activar para suspender temporalmente la tienda</span>
                      
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#137fec]"></div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shipping Management Card */}
              <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col transition-colors">
                <div className="p-6 border-b border-[#e7edf3] dark:border-[#2d3a4b] flex justify-between items-center">
                  <h3 className="text-[#0d141b] dark:text-white text-lg font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#137fec]">local_shipping</span>
                    Gestión de Envíos
                  </h3>
                  <button className="text-[#137fec] hover:text-[#0e5eb0] text-sm font-medium transition-colors">Guardar Cambios</button>
                </div>
                <div className="p-6 flex flex-col gap-5">
                  <div className="flex flex-col gap-4">
                    <label className="text-sm font-medium text-[#0d141b] dark:text-white mb-1">Proveedores de Logística</label>
                    
                    <div className="flex items-center justify-between p-3 border border-[#cfdbe7] dark:border-[#405166] rounded-lg hover:bg-gray-50 dark:hover:bg-[#1e2a38] transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[#4c739a]">package_2</span>
                        <div>
                          <p className="text-sm font-medium text-[#0d141b] dark:text-white">Correo Argentino</p>
                          <p className="text-xs text-[#4c739a]">Envíos a todo el país</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#137fec]"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-[#cfdbe7] dark:border-[#405166] rounded-lg hover:bg-gray-50 dark:hover:bg-[#1e2a38] transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[#4c739a]">local_shipping</span>
                        <div>
                          <p className="text-sm font-medium text-[#0d141b] dark:text-white">Andreani</p>
                          <p className="text-xs text-[#4c739a]">Servicio Priority</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#137fec]"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between p-3 border border-[#cfdbe7] dark:border-[#405166] rounded-lg hover:bg-gray-50 dark:hover:bg-[#1e2a38] transition-colors">
                      <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-[#4c739a]">two_wheeler</span>
                        <div>
                          <p className="text-sm font-medium text-[#0d141b] dark:text-white">Moto Mensajería (CABA)</p>
                          <p className="text-xs text-[#4c739a]">Entrega en el día</p>
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-[#137fec]"></div>
                      </label>
                    </div>
                  </div>
                  
                  <div className="h-px bg-[#e7edf3] dark:bg-[#2d3a4b] my-1"></div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-[#0d141b] dark:text-white">Costo Envío Fijo (CABA)</label>
                      <div className="relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-gray-500 sm:text-sm">$</span>
                        </div>
                        <input className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] pl-7 pr-12 text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors" type="text" defaultValue="3500"/>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <span className="text-gray-500 sm:text-sm">ARS</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-[#0d141b] dark:text-white">Envío Gratis Desde</label>
                      <div className="relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                          <span className="text-gray-500 sm:text-sm">$</span>
                        </div>
                        <input className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] pl-7 pr-12 text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors" type="text" defaultValue="80000"/>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                          <span className="text-gray-500 sm:text-sm">ARS</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Integrations Card */}
              <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col transition-colors">
                <div className="p-6 border-b border-[#e7edf3] dark:border-[#2d3a4b] flex justify-between items-center">
                  <h3 className="text-[#0d141b] dark:text-white text-lg font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#137fec]">extension</span>
                    Integraciones y APIs
                  </h3>
                  <button className="text-[#137fec] hover:text-[#0e5eb0] text-sm font-medium transition-colors">Guardar Cambios</button>
                </div>
                <div className="p-6 flex flex-col gap-6">
                  <div className="border border-[#e7edf3] dark:border-[#2d3a4b] rounded-xl p-4 bg-gray-50 dark:bg-[#1e2a38]/50 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-blue-500 text-[28px]">payments</span>
                      <h4 className="text-base font-semibold text-[#0d141b] dark:text-white">Mercado Pago</h4>
                      <span className="ml-auto bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs px-2 py-0.5 rounded-full font-medium">Conectado</span>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-[#4c739a]">Public Key</label>
                        <input className="block w-full rounded-md border-[#cfdbe7] dark:border-[#405166] bg-white dark:bg-[#1a2634] text-[#0d141b] dark:text-white text-xs focus:border-[#137fec] focus:ring-[#137fec] transition-colors" type="password" defaultValue="TEST-1234-5678-9012"/>
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-medium text-[#4c739a]">Access Token</label>
                        <input className="block w-full rounded-md border-[#cfdbe7] dark:border-[#405166] bg-white dark:bg-[#1a2634] text-[#0d141b] dark:text-white text-xs focus:border-[#137fec] focus:ring-[#137fec] transition-colors" type="password" defaultValue="TEST-1234-5678-9012-TOKEN"/>
                      </div>
                    </div>
                  </div>
                  <div className="border border-[#e7edf3] dark:border-[#2d3a4b] rounded-xl p-4 bg-gray-50 dark:bg-[#1e2a38]/50 transition-colors">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="material-symbols-outlined text-orange-500 text-[28px]">analytics</span>
                      <h4 className="text-base font-semibold text-[#0d141b] dark:text-white">Google Analytics 4</h4>
                      <span className="ml-auto bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs px-2 py-0.5 rounded-full font-medium">Desconectado</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-[#4c739a]">Measurement ID (G-XXXXXXXXXX)</label>
                      <input className="block w-full rounded-md border-[#cfdbe7] dark:border-[#405166] bg-white dark:bg-[#1a2634] text-[#0d141b] dark:text-white text-xs focus:border-[#137fec] focus:ring-[#137fec] transition-colors" placeholder="G-" type="text"/>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notifications Card */}
              <div className="bg-white dark:bg-[#1a2634] rounded-xl border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col transition-colors">
                <div className="p-6 border-b border-[#e7edf3] dark:border-[#2d3a4b] flex justify-between items-center">
                  <h3 className="text-[#0d141b] dark:text-white text-lg font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-[#137fec]">notifications_active</span>
                    Notificaciones por Email
                  </h3>
                  <button className="text-[#137fec] hover:text-[#0e5eb0] text-sm font-medium transition-colors">Guardar Cambios</button>
                </div>
                <div className="p-6 flex flex-col gap-6">
                  <p className="text-sm text-[#4c739a] -mt-2">Configura qué emails transaccionales se envían automáticamente.</p>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input defaultChecked className="w-4 h-4 text-[#137fec] border-gray-300 rounded focus:ring-[#137fec] dark:bg-gray-700 dark:border-gray-600" id="email_order" type="checkbox"/>
                      </div>
                      <div className="ml-3 text-sm">
                        <label className="font-medium text-[#0d141b] dark:text-white" htmlFor="email_order">Confirmación de Pedido</label>
                        <p className="text-[#4c739a] text-xs">Se envía al cliente cuando completa una compra.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input defaultChecked className="w-4 h-4 text-[#137fec] border-gray-300 rounded focus:ring-[#137fec] dark:bg-gray-700 dark:border-gray-600" id="email_shipping" type="checkbox"/>
                      </div>
                      <div className="ml-3 text-sm">
                        <label className="font-medium text-[#0d141b] dark:text-white" htmlFor="email_shipping">Actualización de Envío</label>
                        <p className="text-[#4c739a] text-xs">Se envía cuando cambia el estado del pedido a "Enviado".</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input defaultChecked className="w-4 h-4 text-[#137fec] border-gray-300 rounded focus:ring-[#137fec] dark:bg-gray-700 dark:border-gray-600" id="email_admin" type="checkbox"/>
                      </div>
                      <div className="ml-3 text-sm">
                        <label className="font-medium text-[#0d141b] dark:text-white" htmlFor="email_admin">Alerta de Nuevo Pedido (Admin)</label>
                        <p className="text-[#4c739a] text-xs">Notificación interna para el equipo de ventas.</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="flex items-center h-5">
                        <input className="w-4 h-4 text-[#137fec] border-gray-300 rounded focus:ring-[#137fec] dark:bg-gray-700 dark:border-gray-600" id="email_stock" type="checkbox"/>
                      </div>
                      <div className="ml-3 text-sm">
                        <label className="font-medium text-[#0d141b] dark:text-white" htmlFor="email_stock">Alerta de Stock Bajo</label>
                        <p className="text-[#4c739a] text-xs">Aviso cuando un producto tiene menos de 5 unidades.</p>
                      </div>
                    </div>
                  </div>
                  <div className="h-px bg-[#e7edf3] dark:bg-[#2d3a4b]"></div>
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[#0d141b] dark:text-white">Remitente de Emails</label>
                    <input className="block w-full rounded-lg border-[#cfdbe7] dark:border-[#405166] bg-gray-50 dark:bg-[#1e2a38] text-[#0d141b] dark:text-white focus:border-[#137fec] focus:ring-[#137fec] sm:text-sm transition-colors" type="text" defaultValue="Aguardi <no-reply@aguardi.com>"/>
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

export default AdminSettings;