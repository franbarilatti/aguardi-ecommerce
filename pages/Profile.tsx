import React from 'react';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] font-display text-[#0d141b] dark:text-slate-50 flex flex-col min-h-screen">
      {/* Container matching the max-width of the header/footer */}
      <div className="flex flex-1 max-w-[1440px] mx-auto w-full h-full">
        
        {/* Sidebar */}
        <aside className="hidden lg:flex w-72 flex-col justify-between bg-white dark:bg-[#1a2632] border-r border-[#e7edf3] dark:border-gray-700 p-6 sticky top-[80px] h-[calc(100vh-80px)] overflow-y-auto transition-colors">
          <div className="flex flex-col gap-8">
            <div className="flex gap-3 items-center">
              <div 
                className="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-sm border-2 border-[#eb5d93]" 
                style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBcDRkGdYGvjHeLL75p2bVXzk77bHlT1Xv_F7o82Ez1enQazgkqJdekS7bnvDXYFjPMaT3VPcMv3TKiNGbMG40koLovgkd3gXAbP5artP5QqndGseb80ajcys2fMlDm7YXbGVMVhfB1IS1yHhZ3KsDrWKASmPB4e_kdIPKeASW2vnLkPHU6Zr3mnYZvrlgs9rm-fjEE3NwoKmBdgV6wFNQoVUWANaRfcZEsSwp3p6wTYGFX0397fIhWl-G4OUlARag3n-cDTY0qu9lP")'}}
              ></div>
              <div className="flex flex-col">
                <h1 className="text-[#0d141b] dark:text-white text-base font-bold leading-normal">Maria Garcia</h1>
                <p className="text-[#4c739a] dark:text-gray-400 text-xs font-normal leading-normal">Miembro desde 2023</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#e7edf3] dark:bg-primary/20 text-primary group transition-colors" href="#">
                <span className="material-symbols-outlined text-[22px]">grid_view</span>
                <p className="text-sm font-bold leading-normal">Panel Principal</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] dark:text-gray-400 hover:bg-[#f6f7f8] dark:hover:bg-gray-800 hover:text-[#0d141b] dark:hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-[22px]">local_mall</span>
                <p className="text-sm font-medium leading-normal">Mis Pedidos</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] dark:text-gray-400 hover:bg-[#f6f7f8] dark:hover:bg-gray-800 hover:text-[#0d141b] dark:hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-[22px]">assignment_return</span>
                <p className="text-sm font-medium leading-normal">Mis Devoluciones</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] dark:text-gray-400 hover:bg-[#f6f7f8] dark:hover:bg-gray-800 hover:text-[#0d141b] dark:hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-[22px]">person</span>
                <p className="text-sm font-medium leading-normal">Mi Perfil</p>
              </a>
              <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] dark:text-gray-400 hover:bg-[#f6f7f8] dark:hover:bg-gray-800 hover:text-[#0d141b] dark:hover:text-white transition-colors" href="#">
                <span className="material-symbols-outlined text-[22px]">eco</span>
                <p className="text-sm font-medium leading-normal">Impacto Sostenible</p>
              </a>
            </div>
          </div>
          
          <div className="mt-auto pt-6 border-t border-[#e7edf3] dark:border-gray-700">
            <div className="bg-primary/10 dark:bg-primary/20 p-4 rounded-xl flex flex-col gap-2">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <span className="material-symbols-outlined text-lg">verified_user</span>
                <span>Cuenta Segura</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Tus datos están protegidos con encriptación de extremo a extremo.</p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col p-4 md:p-8 lg:p-10 gap-8 overflow-x-hidden">
          <div className="flex flex-col gap-3">
            <h1 className="text-[#0d141b] dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Bienvenido de nuevo, Maria</h1>
            <p className="text-[#4c739a] dark:text-gray-400 text-base font-normal max-w-2xl">Gestiona tus pedidos, devoluciones y preferencias personales en un solo lugar. Tus elecciones sostenibles marcan la diferencia.</p>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col justify-between gap-4 rounded-xl p-6 bg-white dark:bg-[#1a2632] border border-[#cfdbe7] dark:border-gray-700 shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 top-0 w-2 h-full bg-[#9ccf5e] opacity-80"></div>
              <div className="flex justify-between items-start">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-[#9ccf5e] dark:text-green-400">
                  <span className="material-symbols-outlined">eco</span>
                </div>
                <span className="text-[#078838] bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded text-xs font-bold">+5% este mes</span>
              </div>
              <div>
                <p className="text-[#4c739a] dark:text-gray-400 text-sm font-medium mb-1">Eco-Contribución</p>
                <p className="text-[#0d141b] dark:text-white text-2xl font-bold">2kg CO2 Ahorrado</p>
              </div>
            </div>
            
            <div className="flex flex-col justify-between gap-4 rounded-xl p-6 bg-white dark:bg-[#1a2632] border border-[#cfdbe7] dark:border-gray-700 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 w-2 h-full bg-primary opacity-80"></div>
              <div className="flex justify-between items-start">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-primary">
                  <span className="material-symbols-outlined">local_mall</span>
                </div>
                <span className="text-primary bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded text-xs font-bold">Activo: 1</span>
              </div>
              <div>
                <p className="text-[#4c739a] dark:text-gray-400 text-sm font-medium mb-1">Pedidos este Año</p>
                <p className="text-[#0d141b] dark:text-white text-2xl font-bold">12 Pedidos</p>
              </div>
            </div>
            
            <div className="flex flex-col justify-between gap-4 rounded-xl p-6 bg-white dark:bg-[#1a2632] border border-[#cfdbe7] dark:border-gray-700 shadow-sm relative overflow-hidden">
              <div className="absolute right-0 top-0 w-2 h-full bg-[#eb5d93] opacity-80"></div>
              <div className="flex justify-between items-start">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-[#eb5d93] dark:text-purple-400">
                  <span className="material-symbols-outlined">loyalty</span>
                </div>
                <span className="text-[#eb5d93] dark:text-purple-400 bg-pink-50 dark:bg-purple-900/20 px-2 py-1 rounded text-xs font-bold">Nivel Plata</span>
              </div>
              <div>
                <p className="text-[#4c739a] dark:text-gray-400 text-sm font-medium mb-1">Puntos de Lealtad</p>
                <p className="text-[#0d141b] dark:text-white text-2xl font-bold">450 pts</p>
              </div>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1a2632] border border-[#e7edf3] dark:border-gray-700 hover:border-primary dark:hover:border-primary transition-colors group text-left shadow-sm">
              <div className="bg-[#e7edf3] dark:bg-gray-800 p-3 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">assignment_return</span>
              </div>
              <div>
                <p className="font-bold text-[#0d141b] dark:text-white">Iniciar Devolución</p>
                <p className="text-xs text-gray-500">Devoluciones fáciles</p>
              </div>
            </button>
            <button className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1a2632] border border-[#e7edf3] dark:border-gray-700 hover:border-primary dark:hover:border-primary transition-colors group text-left shadow-sm">
              <div className="bg-[#e7edf3] dark:bg-gray-800 p-3 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">map</span>
              </div>
              <div>
                <p className="font-bold text-[#0d141b] dark:text-white">Mis Direcciones</p>
                <p className="text-xs text-gray-500">Gestionar envíos</p>
              </div>
            </button>
            <button className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1a2632] border border-[#e7edf3] dark:border-gray-700 hover:border-primary dark:hover:border-primary transition-colors group text-left shadow-sm">
              <div className="bg-[#e7edf3] dark:bg-gray-800 p-3 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">credit_card</span>
              </div>
              <div>
                <p className="font-bold text-[#0d141b] dark:text-white">Métodos de Pago</p>
                <p className="text-xs text-gray-500">Billetera segura</p>
              </div>
            </button>
            <button className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-[#1a2632] border border-[#e7edf3] dark:border-gray-700 hover:border-[#eb5d93] dark:hover:border-[#eb5d93] transition-colors group text-left shadow-sm">
              <div className="bg-[#e7edf3] dark:bg-gray-800 p-3 rounded-full text-[#eb5d93] group-hover:bg-[#eb5d93] group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">favorite</span>
              </div>
              <div>
                <p className="font-bold text-[#0d141b] dark:text-white">Lista de Deseos</p>
                <p className="text-xs text-gray-500">Artículos guardados</p>
              </div>
            </button>
          </div>
          
          {/* Recent Orders */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[#0d141b] dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Pedidos Recientes</h2>
              <a className="text-primary text-sm font-bold hover:underline" href="#">Ver Historial Completo</a>
            </div>
            <div className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#e7edf3] dark:border-gray-700 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#f8fafc] dark:bg-gray-800 border-b border-[#e7edf3] dark:border-gray-700">
                    <tr>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#4c739a] dark:text-gray-400">ID Pedido</th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#4c739a] dark:text-gray-400">Fecha</th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#4c739a] dark:text-gray-400">Estado</th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#4c739a] dark:text-gray-400">Artículos</th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#4c739a] dark:text-gray-400">Total</th>
                      <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-[#4c739a] dark:text-gray-400 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7edf3] dark:divide-gray-700">
                    <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-4 px-6">
                        <span className="font-medium text-[#0d141b] dark:text-white">#AG-2024-8892</span>
                      </td>
                      <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-300">24 Oct, 2023</td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
                          <span className="size-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></span>
                          Enviado
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex -space-x-2">
                          <div 
                            className="size-8 rounded-full ring-2 ring-white dark:ring-[#1a2632] bg-cover bg-center" 
                            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAk2mgL6nU5P6j8TNWupTGj0Xkz_xHWqVUdMRt5uSm5IMXI_FpzR1x7sWaL7U3oTbC5PKwR_1j1KL-v7TILFNNmrJEsvr1kKjhPnw09y8NRJxHNAyyURFUpbIPs1m4fvB9crULpfPuy5OOgAy4oRW7_XjIolbcwVLID0Qtc6lhbcTz1uFgX-E6Kb2rHXb4vyhND8zMqj7nmMNuaHRmm0_jbafY5bHCC2TnSjbxrKD6Lkp8-U871wG1HYBRX9Yh3X0bLakpXD9CO_eTY")'}}
                          ></div>
                          <div 
                            className="size-8 rounded-full ring-2 ring-white dark:ring-[#1a2632] bg-cover bg-center" 
                            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCstXaMF4vT5EgZHyLbYRLk9A_8gHY9h-UjjEza-70MaNSfHf_gAo2czLueJrrx5pgSD6fETL5FUhkdZuWoMzzUhXts0F0iG3-NsSAq3tYaik2lhbsfagNndlccqginQiP1qyspTi5MOzMNc7ukWEnBtOxRfQ4FChMKu6Z5lM1JIppjYtaWFk7ZB1TSTJAPtmuCnnCK7AyWoJLQ7FHGClmOGLsBZlpeXdYQvdcFpe9yc_AUloZYcK4iGCFB7NHbic0m4JQNR5c1jIjO")'}}
                          ></div>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-medium text-[#0d141b] dark:text-white">$145.00</td>
                      <td className="py-4 px-6 text-right">
                        <button className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-white bg-primary rounded hover:bg-blue-600 transition-colors">
                          Seguir Pedido
                        </button>
                      </td>
                    </tr>
                    <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="py-4 px-6">
                        <span className="font-medium text-[#0d141b] dark:text-white">#AG-2024-8541</span>
                      </td>
                      <td className="py-4 px-6 text-sm text-gray-600 dark:text-gray-300">12 Sep, 2023</td>
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300">
                          <span className="size-1.5 rounded-full bg-green-600 dark:bg-green-400"></span>
                          Entregado
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex -space-x-2">
                          <div 
                            className="size-8 rounded-full ring-2 ring-white dark:ring-[#1a2632] bg-cover bg-center" 
                            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCq8AvZVumyC4RXh4bvvLUX5ErsXHMChqZ9iRCmGmFaCa0CbiuKbbITms3FerpG_4ElOQTlmNaeaXE8eHEQUNsJsiZ5syEpI6zJQuRPSKdN__fBHdAfwHHGjlSfYFWbDW9HLhN_6r2XY1xik0KZn_rTaOZ3kpKCJ6aHL4Hn_nsbtpgAbPrbm-T9H3_6_NXw6j3d423_pP91PUeF6CgAGcLVGx2EsPFmCMSSgUQiIDhG-rz27jFdEC-CVbIOUIi4Zc8Ex5027AIaeT6j")'}}
                          ></div>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-medium text-[#0d141b] dark:text-white">$89.50</td>
                      <td className="py-4 px-6 text-right">
                        <button className="inline-flex items-center justify-center h-8 px-4 text-xs font-bold text-[#0d141b] bg-[#e7edf3] rounded hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 transition-colors">
                          Ver Detalles
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-[#e7edf3] dark:border-gray-700 bg-[#f8fafc] dark:bg-gray-800/50 flex justify-center md:justify-end">
                <button className="text-sm text-[#4c739a] dark:text-gray-400 hover:text-primary dark:hover:text-primary font-medium flex items-center gap-1">
                  Ver todos los pedidos <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
          
          {/* Community Banner */}
          <div className="flex flex-col md:flex-row gap-6 mt-2 pb-10">
            <div className="flex-1 bg-gradient-to-r from-primary to-[#eb5d93] rounded-xl p-6 md:p-8 text-white relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10 group-hover:scale-110 transition-transform duration-500"></div>
              <div className="relative z-10 max-w-md">
                <div className="flex items-center gap-2 mb-3">
                  <span className="material-symbols-outlined">forum</span>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-90">Comunidad</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">Únete al Foro de Moda Sostenible</h3>
                <p className="opacity-90 mb-6 text-sm md:text-base">Conéctate con otros padres, comparte consejos de estilo para eventos de gala y participa en nuestra iniciativa de intercambio de ropa.</p>
                <Link to="/community" className="bg-white text-primary px-5 py-2 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors">
                   Visitar Comunidad
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;