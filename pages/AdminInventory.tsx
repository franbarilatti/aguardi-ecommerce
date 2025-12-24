
import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const AdminInventory: React.FC = () => {
  const { products, deleteProduct } = useProducts();

  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-[#0d141b] dark:text-[#e0e0e0] font-display antialiased overflow-hidden h-screen flex w-full">
      {/* Sidebar - Same as before */}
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
              <Link to="/admin/products" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#137fec]/10 text-[#137fec] dark:bg-[#137fec]/20 dark:text-blue-300 transition-colors">
                <span className="material-symbols-outlined text-[24px] fill-1">inventory_2</span>
                <span className="text-sm font-medium">Inventario</span>
              </Link>
              <Link to="/admin/users" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">group</span>
                <span className="text-sm font-medium">Usuarios</span>
              </Link>
              <Link to="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">settings</span>
                <span className="text-sm font-medium">Configuración</span>
              </Link>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative transition-colors">
        <header className="h-16 bg-white dark:bg-[#1a2634] border-b border-[#e7edf3] dark:border-[#2d3a4b] flex items-center justify-between px-8 shrink-0 z-10 transition-colors">
           <div className="flex items-center text-[#4c739a] text-sm">
              <Link to="/admin" className="hover:text-[#137fec] cursor-pointer transition-colors">Inicio</Link>
              <span className="mx-2">/</span>
              <span className="text-[#0d141b] dark:text-white font-medium">Inventario</span>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#f6f7f8] dark:bg-[#101922] p-8 transition-colors">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-6 pb-10">
            <div className="flex flex-wrap justify-between items-end gap-4">
                <div>
                  <h2 className="text-[#0d141b] dark:text-white text-3xl font-bold tracking-tight">Gestión de Inventario</h2>
                  <p className="text-[#4c739a] text-base mt-1">Administra el catálogo de productos.</p>
                </div>
                <div className="flex gap-3">
                  <Link to="/admin/add-product" className="bg-[#137fec] hover:bg-[#0e5eb0] text-white px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors shadow-sm shadow-blue-200 dark:shadow-none">
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Añadir Producto
                  </Link>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1a2634] border border-[#e7edf3] dark:border-[#2d3a4b] rounded-xl overflow-hidden shadow-sm transition-colors">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#f8fafc] dark:bg-[#253241] border-b border-[#e7edf3] dark:border-[#2d3a4b]">
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">ID</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Nombre</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Categoría</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase text-right">Precio</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7edf3] dark:divide-[#2d3a4b]">
                    {products.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-[#1e2a38] transition-colors group">
                        <td className="p-4 text-[#4c739a] font-medium text-sm">#{item.id}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div 
                                className="bg-center bg-no-repeat bg-cover rounded-lg size-10 border border-gray-200" 
                                style={{backgroundImage: `url("${item.image}")`}}
                            ></div>
                            <span className="text-[#0d141b] dark:text-white text-sm font-medium">{item.name}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-[#0d141b] dark:text-white font-semibold text-sm">${item.price.toLocaleString()}</span>
                        </td>
                        <td className="p-4 text-center">
                          <button onClick={() => deleteProduct(item.id)} className="p-1.5 text-[#4c739a] hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors" title="Eliminar">
                              <span className="material-symbols-outlined text-[20px]">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminInventory;
