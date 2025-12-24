
import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-white overflow-hidden font-display h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] flex flex-col justify-between p-4 z-20 transition-colors">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 px-2">
            <div className="bg-[#137fec]/10 flex items-center justify-center rounded-lg size-10 text-[#137fec]">
              <span className="material-symbols-outlined filled">local_mall</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 dark:text-white text-base font-bold leading-normal">Aguardi</h1>
              <p className="text-slate-500 dark:text-slate-400 text-xs font-normal leading-normal">Panel Admin</p>
            </div>
          </div>
          <nav className="flex flex-col gap-2">
            <Link className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#137fec]/10 text-[#137fec] group" to="/admin">
              <span className="material-symbols-outlined filled">dashboard</span>
              <p className="text-sm font-semibold leading-normal">Dashboard</p>
            </Link>
            <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors" href="#">
              <span className="material-symbols-outlined">shopping_bag</span>
              <p className="text-sm font-medium leading-normal">Órdenes</p>
            </a>
            <Link to="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
              <span className="material-symbols-outlined">inventory_2</span>
              <p className="text-sm font-medium leading-normal">Productos</p>
            </Link>
            <Link to="/admin/users" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
              <span className="material-symbols-outlined">group</span>
              <p className="text-sm font-medium leading-normal">Clientes</p>
            </Link>
            <Link to="/admin/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
              <span className="material-symbols-outlined">settings</span>
              <p className="text-sm font-medium leading-normal">Configuración</p>
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-3 px-3 py-2 border-t border-slate-200 dark:border-slate-800 mt-4 pt-4">
          <div 
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-8 border border-slate-200 dark:border-slate-700" 
            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCv8RzXVH0q6l1k5fiExMXV4AgroiJ2T59aZPADX0TLI58BbpG4qn9TiGBpD7ZUziV0GR0aytD6CwHJnQeosPrpOSlWBV8lP8HlD7PG2fJ9hYLwYLPgwqT6tBk-a_atrdRkXfBOzbP1MnSzvn3ioprHJatdSLfDP9q6lu7gXsEVA0rmz9DevCME_vDyg7PSe_gA-FdHxvZeXeOd_dZUj-Ur-jt1zJtZyP7pak0pcOsDUpzKQlc3HGR35V44rU_LdotyPGAEo8wOI-iB")'}}
            title="Administrator profile"
          >
          </div>
          <div className="flex flex-col overflow-hidden">
            <p className="text-slate-900 dark:text-white text-sm font-medium truncate">Admin User</p>
            <p className="text-slate-500 dark:text-slate-400 text-xs truncate">admin@aguardi.com</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] px-8 py-4 shrink-0 transition-colors">
          <div className="flex flex-col min-w-40 max-w-64 w-full">
            <div className="flex w-full items-center rounded-lg h-10 bg-slate-100 dark:bg-slate-800 px-4 gap-2 transition-colors">
              <span className="material-symbols-outlined text-slate-400">search</span>
              <input className="w-full bg-transparent border-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-0 p-0" placeholder="Buscar órdenes, productos..."/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#111a22]"></span>
            </button>
            <button className="flex items-center justify-center rounded-full size-10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors">
              <span className="material-symbols-outlined">help</span>
            </button>
            <Link to="/" className="flex items-center justify-center rounded-full size-10 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors" title="Ver Tienda">
              <span className="material-symbols-outlined">storefront</span>
            </Link>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#f6f7f8] dark:bg-[#101922] transition-colors">
          <div className="max-w-6xl mx-auto flex flex-col gap-8">
            
            {/* Title & Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">Panel de Control</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Resumen de actividad en Aguardi Argentina.</p>
              </div>
              <div className="flex items-center gap-2 bg-white dark:bg-[#111a22] border border-slate-200 dark:border-slate-700 rounded-lg p-1 transition-colors">
                <button className="px-3 py-1.5 text-sm font-medium rounded bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm transition-colors">Hoy</button>
                <button className="px-3 py-1.5 text-sm font-medium rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">Semana</button>
                <button className="px-3 py-1.5 text-sm font-medium rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">Mes</button>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#111a22] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Ingresos Totales (ARS)</p>
                  <span className="material-symbols-outlined text-green-600 bg-green-100 dark:bg-green-900/30 rounded p-1 text-[20px]">trending_up</span>
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">$ 1.250.000</p>
                  <p className="text-green-600 text-xs font-medium mt-1">+12% vs mes anterior</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#111a22] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Número de Órdenes</p>
                  <span className="material-symbols-outlined text-[#137fec] bg-blue-50 dark:bg-blue-900/30 rounded p-1 text-[20px]">shopping_cart</span>
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">342</p>
                  <p className="text-green-600 text-xs font-medium mt-1">+5% vs mes anterior</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#111a22] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Valor Promedio (ARS)</p>
                  <span className="material-symbols-outlined text-orange-500 bg-orange-50 dark:bg-orange-900/30 rounded p-1 text-[20px]">receipt_long</span>
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">$ 3.650</p>
                  <p className="text-slate-400 text-xs font-medium mt-1">Estable</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 rounded-xl p-5 bg-white dark:bg-[#111a22] border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
                <div className="flex items-center justify-between">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Órdenes Pendientes</p>
                  <span className="material-symbols-outlined text-purple-500 bg-purple-50 dark:bg-purple-900/30 rounded p-1 text-[20px]">pending_actions</span>
                </div>
                <div>
                  <p className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">24</p>
                  <p className="text-red-500 text-xs font-medium mt-1">Requieren atención</p>
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue Chart */}
              <div className="lg:col-span-2 flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] p-6 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Tendencia de Ingresos</h3>
                  <button className="text-sm text-[#137fec] font-medium hover:underline">Ver reporte completo</button>
                </div>
                <div className="flex flex-col flex-1 h-64 w-full relative">
                  <div className="absolute inset-0 flex flex-col justify-between text-xs text-slate-300 pointer-events-none">
                    <div className="w-full border-b border-dashed border-slate-200 dark:border-slate-700 h-0"></div>
                    <div className="w-full border-b border-dashed border-slate-200 dark:border-slate-700 h-0"></div>
                    <div className="w-full border-b border-dashed border-slate-200 dark:border-slate-700 h-0"></div>
                    <div className="w-full border-b border-slate-200 dark:border-slate-700 h-0"></div>
                  </div>
                  <svg className="w-full h-full overflow-visible z-10" preserveAspectRatio="none" viewBox="0 0 100 40">
                    <defs>
                      <linearGradient id="gradient-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#137fec" stopOpacity="0.2"></stop>
                        <stop offset="100%" stopColor="#137fec" stopOpacity="0"></stop>
                      </linearGradient>
                    </defs>
                    <path d="M0,35 Q10,32 20,25 T40,20 T60,15 T80,8 T100,5 V40 H0 Z" fill="url(#gradient-fill)"></path>
                    <path d="M0,35 Q10,32 20,25 T40,20 T60,15 T80,8 T100,5" fill="none" stroke="#137fec" strokeLinecap="round" strokeWidth="0.8" vectorEffect="non-scaling-stroke"></path>
                    <circle className="cursor-pointer hover:r-2 transition-all" cx="20" cy="25" fill="white" r="1.5" stroke="#137fec" strokeWidth="0.5"></circle>
                    <circle className="cursor-pointer hover:r-2 transition-all" cx="40" cy="20" fill="white" r="1.5" stroke="#137fec" strokeWidth="0.5"></circle>
                    <circle className="cursor-pointer hover:r-2 transition-all" cx="60" cy="15" fill="white" r="1.5" stroke="#137fec" strokeWidth="0.5"></circle>
                    <circle className="cursor-pointer hover:r-2 transition-all" cx="80" cy="8" fill="white" r="1.5" stroke="#137fec" strokeWidth="0.5"></circle>
                  </svg>
                  <div className="flex justify-between mt-4 text-xs text-slate-400">
                    <span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span>
                  </div>
                </div>
              </div>

              {/* Order Status */}
              <div className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] p-6 shadow-sm transition-colors">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Estado de Órdenes</h3>
                <div className="flex flex-col gap-4 flex-1">
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="size-10 rounded-full bg-orange-100 dark:bg-orange-900/20 text-orange-600 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">inventory</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">En preparación</p>
                      <p className="text-xs text-slate-500">Armado de paquetes</p>
                    </div>
                    <span className="text-lg font-bold text-slate-700 dark:text-slate-300">12</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="size-10 rounded-full bg-blue-100 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">local_shipping</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">En envío</p>
                      <p className="text-xs text-slate-500">Despachados hoy</p>
                    </div>
                    <span className="text-lg font-bold text-slate-700 dark:text-slate-300">8</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-colors">
                    <div className="size-10 rounded-full bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[20px]">payments</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">Pendiente Pago</p>
                      <p className="text-xs text-slate-500">Aguardando confirmación</p>
                    </div>
                    <span className="text-lg font-bold text-slate-700 dark:text-slate-300">4</span>
                  </div>
                </div>
                <button className="w-full mt-4 py-2 text-sm text-[#137fec] font-medium border border-[#137fec]/20 rounded-lg hover:bg-[#137fec]/5 transition-colors">Ver todas las pendientes</button>
              </div>
            </div>

            {/* Categories & Best Sellers */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Categories */}
              <div className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] p-6 shadow-sm transition-colors">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Ventas por Categoría</h3>
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Moda Infantil</span>
                      <span className="text-slate-900 dark:text-white font-bold">65%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
                      <div className="bg-[#137fec] h-2.5 rounded-full" style={{width: '65%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400">$ 812.500 ARS</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Gala Adultos</span>
                      <span className="text-slate-900 dark:text-white font-bold">25%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
                      <div className="bg-indigo-500 h-2.5 rounded-full" style={{width: '25%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400">$ 312.500 ARS</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-700 dark:text-slate-300 font-medium">Accesorios</span>
                      <span className="text-slate-900 dark:text-white font-bold">10%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
                      <div className="bg-teal-400 h-2.5 rounded-full" style={{width: '10%'}}></div>
                    </div>
                    <p className="text-xs text-slate-400">$ 125.000 ARS</p>
                  </div>
                </div>
              </div>

              {/* Best Sellers */}
              <div className="lg:col-span-2 flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] p-6 shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Productos Más Vendidos</h3>
                  <button className="text-slate-400 hover:text-slate-600"><span className="material-symbols-outlined">more_horiz</span></button>
                </div>
                <div className="flex flex-col gap-4 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
                  {/* Product 1 */}
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div 
                        className="size-12 rounded-lg bg-slate-200 bg-center bg-cover border border-slate-100 dark:border-slate-700" 
                        style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuASroIGN-VdKt2JkZeI96hyGkudM9l3Nw7lplEef1z_YinecOnPaVns3V-WdJ7x1bxG1uvKP-579YloQp7mtqAN-7X82RPbzOEztHsdQg2SKov3cAduugcyz11Fbn4aHFtO3wy2FB-Wu60giU6gsx7JhW7LOsx2rOC7jpqSP8Qgte44_NqdrvmOCuzyKS8va6jxpfji5Brq21CXRa7uG5S37ICNBaJRb3rY2qOoF9fEaHjbDl2SOmZZ4D3IBl1KcHBulhVdpq31_75z")'}}
                      ></div>
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#137fec] transition-colors">Vestido Gala Noche</p>
                        <p className="text-xs text-slate-500">Categoría: Gala Adultos</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">$ 45.000</p>
                      <p className="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">124 vendidos</p>
                    </div>
                  </div>
                  {/* Product 2 */}
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div 
                        className="size-12 rounded-lg bg-slate-200 bg-center bg-cover border border-slate-100 dark:border-slate-700" 
                        style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_gVlNzQ2jj6K1Hq0Q2_1TYzdSzVdaAf9K42OdEdiMEM2YWP0ItIOe_8vfnq1hx9mLvbPWHT_gyM4OFkIGdjr0tG7mCyqbIjuY0tXIQPzl03BOSXcKQZIDUe-8l6kxb2Yecfl82cNPvQJ7-qGapJc6q5fz8owGAKAcCerZL3Lj3zrQexvnq3vT0XjHh2BmY-pVLt8Jl6upOYtPFNeatcNxOVbWGkX8SWVWNeVkWC9xIKRT8x2BJ9DuTctqlMiHyKuJPr4fE8VWN74_")'}}
                      ></div>
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#137fec] transition-colors">Traje Infantil Lino</p>
                        <p className="text-xs text-slate-500">Categoría: Moda Infantil</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">$ 22.500</p>
                      <p className="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">98 vendidos</p>
                    </div>
                  </div>
                  {/* Product 3 */}
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div 
                        className="size-12 rounded-lg bg-slate-200 bg-center bg-cover border border-slate-100 dark:border-slate-700" 
                        style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD1Fcl0UE5DSXQTMeFXOwYi6CWXJMeE3JPtee4Nv5zFuDE9j7eD9L5NiovbhgWWvexCpyNgHMsTQY0V2NlZX821Tb-PAzK0pHpMLdhmr1ElTa65c1iMBpbCaSj9alEjX_xiY1ecJiL9755MKO5RmJW6UfURtiIFHiFH1EsB5He8W_L3RL-HIAVZQgZ-z67HwPQb7HzuHxKSgEGAdk2IVT6oiU3opXincqgsvybMTfAZiRXxRgHxKQ8tiutg4j0MIjNwuVtLfKFMkS6h")'}}
                      ></div>
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#137fec] transition-colors">Zapatos Charol Talle 28</p>
                        <p className="text-xs text-slate-500">Categoría: Accesorios</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">$ 18.200</p>
                      <p className="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">85 vendidos</p>
                    </div>
                  </div>
                   {/* Product 4 */}
                  <div className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div 
                        className="size-12 rounded-lg bg-slate-200 bg-center bg-cover border border-slate-100 dark:border-slate-700" 
                        style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCv8RzXVH0q6l1k5fiExMXV4AgroiJ2T59aZPADX0TLI58BbpG4qn9TiGBpD7ZUziV0GR0aytD6CwHJnQeosPrpOSlWBV8lP8HlD7PG2fJ9hYLwYLPgwqT6tBk-a_atrdRkXfBOzbP1MnSzvn3ioprHJatdSLfDP9q6lu7gXsEVA0rmz9DevCME_vDyg7PSe_gA-FdHxvZeXeOd_dZUj-Ur-jt1zJtZyP7pak0pcOsDUpzKQlc3HGR35V44rU_LdotyPGAEo8wOI-iB")'}}
                      ></div>
                      <div className="flex flex-col">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-[#137fec] transition-colors">Camisa Algodón Eco</p>
                        <p className="text-xs text-slate-500">Categoría: Moda Infantil</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <p className="text-sm font-bold text-slate-900 dark:text-white">$ 15.400</p>
                      <p className="text-xs font-medium text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded-full">76 vendidos</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Orders Table */}
            <div className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111a22] overflow-hidden shadow-sm transition-colors">
              <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Órdenes Recientes</h3>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium transition-colors">
                    <span className="material-symbols-outlined text-[18px]">filter_list</span>
                    Filtrar
                  </button>
                  <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium transition-colors">
                    <span className="material-symbols-outlined text-[18px]">download</span>
                    Exportar
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                  <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-semibold text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="px-6 py-4" scope="col">ID Orden</th>
                      <th className="px-6 py-4" scope="col">Cliente</th>
                      <th className="px-6 py-4" scope="col">Productos</th>
                      <th className="px-6 py-4" scope="col">Fecha</th>
                      <th className="px-6 py-4" scope="col">Total</th>
                      <th className="px-6 py-4" scope="col">Estado</th>
                      <th className="px-6 py-4 text-right" scope="col">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">#ORD-00124</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div 
                            className="bg-slate-200 dark:bg-slate-700 rounded-full size-8 bg-center bg-cover" 
                            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuASroIGN-VdKt2JkZeI96hyGkudM9l3Nw7lplEef1z_YinecOnPaVns3V-WdJ7x1bxG1uvKP-579YloQp7mtqAN-7X82RPbzOEztHsdQg2SKov3cAduugcyz11Fbn4aHFtO3wy2FB-Wu60giU6gsx7JhW7LOsx2rOC7jpqSP8Qgte44_NqdrvmOCuzyKS8va6jxpfji5Brq21CXRa7uG5S37ICNBaJRb3rY2qOoF9fEaHjbDl2SOmZZ4D3IBl1KcHBulhVdpq31_75z")'}}
                          ></div>
                          <div className="font-medium">María González</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">Vestido Gala Noche (x1)</td>
                      <td className="px-6 py-4">24 Oct, 2023</td>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$ 45.000</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">
                          <span className="size-1.5 rounded-full bg-green-600 dark:bg-green-400"></span>
                          Completado
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-[#137fec] transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">#ORD-00123</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div 
                            className="bg-slate-200 dark:bg-slate-700 rounded-full size-8 bg-center bg-cover" 
                            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC_gVlNzQ2jj6K1Hq0Q2_1TYzdSzVdaAf9K42OdEdiMEM2YWP0ItIOe_8vfnq1hx9mLvbPWHT_gyM4OFkIGdjr0tG7mCyqbIjuY0tXIQPzl03BOSXcKQZIDUe-8l6kxb2Yecfl82cNPvQJ7-qGapJc6q5fz8owGAKAcCerZL3Lj3zrQexvnq3vT0XjHh2BmY-pVLt8Jl6upOYtPFNeatcNxOVbWGkX8SWVWNeVkWC9xIKRT8x2BJ9DuTctqlMiHyKuJPr4fE8VWN74_")'}}
                          ></div>
                          <div className="font-medium">Carlos Rodriguez</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">Traje Infantil Lino (x1)</td>
                      <td className="px-6 py-4">24 Oct, 2023</td>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$ 22.500</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-50 dark:bg-yellow-900/30 px-2 py-1 text-xs font-medium text-yellow-800 dark:text-yellow-400 ring-1 ring-inset ring-yellow-600/20">
                          <span className="size-1.5 rounded-full bg-yellow-600 dark:bg-yellow-400"></span>
                          Pendiente
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-[#137fec] transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">#ORD-00122</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-[#137fec]/20 text-[#137fec] rounded-full size-8 flex items-center justify-center font-bold text-xs">
                              LP
                          </div>
                          <div className="font-medium">Lucía Perez</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">Pack Remeras Algodón (x3)</td>
                      <td className="px-6 py-4">23 Oct, 2023</td>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$ 15.800</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 px-2 py-1 text-xs font-medium text-blue-700 dark:text-blue-400 ring-1 ring-inset ring-blue-700/10">
                          <span className="size-1.5 rounded-full bg-blue-600 dark:bg-blue-400"></span>
                          Enviado
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-[#137fec] transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">#ORD-00121</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div 
                            className="bg-slate-200 dark:bg-slate-700 rounded-full size-8 bg-center bg-cover" 
                            style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD1Fcl0UE5DSXQTMeFXOwYi6CWXJMeE3JPtee4Nv5zFuDE9j7eD9L5NiovbhgWWvexCpyNgHMsTQY0V2NlZX821Tb-PAzK0pHpMLdhmr1ElTa65c1iMBpbCaSj9alEjX_xiY1ecJiL9755MKO5RmJW6UfURtiIFHiFH1EsB5He8W_L3RL-HIAVZQgZ-z67HwPQb7HzuHxKSgEGAdk2IVT6oiU3opXincqgsvybMTfAZiRXxRgHxKQ8tiutg4j0MIjNwuVtLfKFMkS6h")'}}
                          ></div>
                          <div className="font-medium">Sofia Martínez</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">Zapatos Charol Talle 28 (x1)</td>
                      <td className="px-6 py-4">23 Oct, 2023</td>
                      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">$ 18.200</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 dark:bg-green-900/30 px-2 py-1 text-xs font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/20">
                          <span className="size-1.5 rounded-full bg-green-600 dark:bg-green-400"></span>
                          Completado
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-[#137fec] transition-colors"><span className="material-symbols-outlined">more_vert</span></button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex justify-center">
                <button className="text-sm text-[#137fec] font-semibold hover:underline">Ver todas las órdenes</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
