import React from 'react';
import { Link } from 'react-router-dom';

const AdminUsers: React.FC = () => {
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
              <Link to="/admin/users" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-[#137fec]/10 text-[#137fec] dark:bg-[#137fec]/20 dark:text-blue-300 transition-colors">
                <span className="material-symbols-outlined text-[24px] fill-1">group</span>
                <span className="text-sm font-medium">Usuarios</span>
              </Link>
              <Link to="/admin/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#4c739a] hover:bg-[#f0f4f8] hover:text-[#0d141b] dark:hover:bg-[#253241] dark:hover:text-white transition-colors">
                <span className="material-symbols-outlined text-[24px]">settings</span>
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
              <span className="text-[#0d141b] dark:text-white font-medium">Usuarios</span>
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
            
            {/* Header & Action */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap justify-between items-end gap-4">
                <div>
                  <h2 className="text-[#0d141b] dark:text-white text-3xl font-bold tracking-tight">Gestión de Usuarios</h2>
                  <p className="text-[#4c739a] text-base mt-1">Administra los usuarios registrados y sus permisos en la plataforma.</p>
                </div>
                <button className="bg-[#137fec] hover:bg-[#0e5eb0] text-white px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors shadow-sm shadow-blue-200 dark:shadow-none">
                  <span className="material-symbols-outlined text-[20px]">person_add</span>
                  Crear Usuario
                </button>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-[#1a2634] rounded-xl p-5 border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col gap-2 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <span className="material-symbols-outlined text-[#137fec] text-[24px]">group</span>
                    </div>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">trending_up</span>
                      +5%
                    </span>
                  </div>
                  <div>
                    <p className="text-[#4c739a] text-sm font-medium">Total Usuarios</p>
                    <p className="text-[#0d141b] dark:text-white text-2xl font-bold mt-1">1,248</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-[#1a2634] rounded-xl p-5 border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col gap-2 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <span className="material-symbols-outlined text-amber-600 text-[24px]">person_outline</span>
                    </div>
                    <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs px-2 py-1 rounded-full font-medium">
                      +12 nuevos
                    </span>
                  </div>
                  <div>
                    <p className="text-[#4c739a] text-sm font-medium">Nuevos (Mes)</p>
                    <p className="text-[#0d141b] dark:text-white text-2xl font-bold mt-1">45</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-[#1a2634] rounded-xl p-5 border border-[#e7edf3] dark:border-[#2d3a4b] shadow-sm flex flex-col gap-2 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                      <span className="material-symbols-outlined text-emerald-600 text-[24px]">verified_user</span>
                    </div>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1">
                      98% Activos
                    </span>
                  </div>
                  <div>
                    <p className="text-[#4c739a] text-sm font-medium">Usuarios Activos</p>
                    <p className="text-[#0d141b] dark:text-white text-2xl font-bold mt-1">1,220</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row justify-between gap-4 bg-white dark:bg-[#1a2634] p-4 rounded-t-xl border border-[#e7edf3] dark:border-[#2d3a4b] border-b-0 transition-colors">
              <div className="flex flex-1 gap-4 max-w-2xl">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#4c739a]">
                    <span className="material-symbols-outlined text-[20px]">search</span>
                  </span>
                  <input className="block w-full pl-10 pr-3 py-2.5 border border-[#cfdbe7] dark:border-[#405166] rounded-lg leading-5 bg-white dark:bg-[#1a2634] text-[#0d141b] dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#137fec] focus:border-[#137fec] sm:text-sm transition duration-150 ease-in-out" placeholder="Buscar por Nombre o Email..." type="text"/>
                </div>
                <div className="w-48 hidden sm:block">
                  <div className="relative">
                    <select className="block w-full pl-3 pr-10 py-2.5 text-base border border-[#cfdbe7] dark:border-[#405166] focus:outline-none focus:ring-[#137fec] focus:border-[#137fec] sm:text-sm rounded-lg bg-white dark:bg-[#1a2634] text-[#0d141b] dark:text-white appearance-none cursor-pointer">
                      <option>Todos los Roles</option>
                      <option>Administrador</option>
                      <option>Cliente</option>
                      <option>Soporte</option>
                      <option>Vendedor</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-[#4c739a]">
                      <span className="material-symbols-outlined text-[20px]">expand_more</span>
                    </div>
                  </div>
                </div>
                <div className="w-auto">
                  <button className="flex items-center gap-2 px-4 py-2.5 border border-[#cfdbe7] dark:border-[#405166] rounded-lg bg-white dark:bg-[#1a2634] text-[#0d141b] dark:text-white hover:bg-gray-50 dark:hover:bg-[#253241] transition-colors text-sm font-medium">
                    <span className="material-symbols-outlined text-[20px]">filter_list</span>
                    <span className="hidden sm:inline">Filtros</span>
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2.5 border border-[#cfdbe7] dark:border-[#405166] rounded-lg bg-white dark:bg-[#1a2634] text-[#4c739a] hover:text-[#137fec] hover:border-[#137fec] dark:hover:text-[#137fec] transition-colors text-sm font-medium group">
                  <span className="material-symbols-outlined text-[20px] group-hover:text-[#137fec]">download</span>
                  <span className="hidden sm:inline">Exportar Usuarios</span>
                </button>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-[#1a2634] border border-[#e7edf3] dark:border-[#2d3a4b] rounded-b-xl overflow-hidden shadow-sm -mt-6 transition-colors">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#f8fafc] dark:bg-[#253241] border-b border-[#e7edf3] dark:border-[#2d3a4b]">
                      <th className="p-4 w-12">
                        <input className="rounded border-gray-300 text-[#137fec] focus:ring-[#137fec] size-4 cursor-pointer" type="checkbox"/>
                      </th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Usuario ID</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Nombre Completo</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Email</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Rol</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase">Fecha Registro</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase text-right">Órdenes</th>
                      <th className="p-4 text-xs font-semibold tracking-wide text-[#4c739a] uppercase text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7edf3] dark:divide-[#2d3a4b]">
                    {/* Rows */}
                    {[
                      {
                        id: '#USR-001',
                        name: 'Maria Fernandez',
                        email: 'maria.f@gmail.com',
                        role: 'Cliente',
                        date: 'Oct 24, 2023',
                        orders: '5',
                        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHdufnDcZQdoUyLvowEMO3MRZb-RlfwuTxKZ34d5EmHwgPcaUaoJeB6FpcIMJOnAZCXuZ-6yhJgsCtAIR2yN3YFQteL3djoGWa3auuMUYxDR8_k9I0ViHnC5ZSyf1Ylz5GJELMIUTjRazTnRDniYX7KGzoBVovWhNp_G6DAHfpiHlnkFUAjSQysD-YVunrjjq7Wf29gob6H_dTUFdVlaPqZ2aw5LJgwthSAzsmh3DSr5AVIlLrJWjsgpP-4pCLLI8zUowV5CE4so3n',
                        roleColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      },
                      {
                        id: '#USR-002',
                        name: 'Juan Carlos',
                        email: 'juan.c@hotmail.com',
                        role: 'Cliente',
                        date: 'Sep 15, 2023',
                        orders: '12',
                        initials: 'JC',
                        initialsColor: 'bg-purple-100 text-purple-600',
                        roleColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      },
                      {
                        id: '#USR-003',
                        name: 'Sofia Lopez',
                        email: 'sofia.l@gmail.com',
                        role: 'Administrador',
                        date: 'Ago 10, 2023',
                        orders: '-',
                        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjF7A61KjTQf7tRNhjtD7KEe3XJH95AeldAt9-ueZgrjTL6uG2xv_A4sXRWrEjzSfIxP5bTo-CCC-znVV7omMDfEm0D75ek6CnlmgWCQEo9FaVbxGw0uaAP0FriW0EyoyowScqh3wc-Xy813bMAVXz8hmSwZVjRx6xNEa5n0If9_39MxW5nVefQzGb-hKMKbOHDefnRIzGl7ShTZQcoE7U7ty0H98SlbWEOk73JEzsWaqd2d92x2exatyeoU9Rs1jlpKL1_Re7FdZT',
                        roleColor: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
                      },
                      {
                        id: '#USR-004',
                        name: 'Pedro Gomez',
                        email: 'pedro.g@empresa.com',
                        role: 'Bloqueado',
                        date: 'Jul 05, 2023',
                        orders: '1',
                        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDmjiU_1hbTszT2hTApa61UEg1UT2Wo1L4YPPt1TafCSXTV4m10EzqmzNUTVN0H8CsWf1BiRKnjfoZNiloFuD0hrEdO41qBDYw6WYi5LMXqb8RDvphSpfh1vPOTRmEOzkL6ThxgD3I19wxNs7ttSybvRig6_PXsx_rnk7g5jq-pTznHNJCjoOP2AzeS5kmaCF30t0MWK31iOIadjEiDIR82Ga8dSwwg1F5awgVdqsxiqPqIayi71tjtF42SLPnpbPr0SSnJitzCmE_',
                        roleColor: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                      },
                      {
                        id: '#USR-005',
                        name: 'Ana Nuñez',
                        email: 'ana.nunez@gmail.com',
                        role: 'Cliente',
                        date: 'Jun 21, 2023',
                        orders: '3',
                        initials: 'AN',
                        initialsColor: 'bg-teal-100 text-teal-600',
                        roleColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                      }
                    ].map((user, index) => (
                      <tr key={index} className="hover:bg-gray-50 dark:hover:bg-[#1e2a38] transition-colors group">
                        <td className="p-4">
                          <input className="rounded border-gray-300 text-[#137fec] focus:ring-[#137fec] size-4 cursor-pointer" type="checkbox"/>
                        </td>
                        <td className="p-4">
                          <span className="text-[#0d141b] dark:text-white font-medium text-sm">{user.id}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            {user.image ? (
                              <div className="bg-center bg-no-repeat bg-cover rounded-full size-8 border border-gray-200" style={{backgroundImage: `url("${user.image}")`}}></div>
                            ) : (
                              <div className={`bg-center bg-no-repeat bg-cover rounded-full size-8 border border-gray-200 flex items-center justify-center font-bold text-xs ${user.initialsColor}`}>{user.initials}</div>
                            )}
                            <span className="text-[#0d141b] dark:text-white text-sm font-medium">{user.name}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-[#4c739a] text-sm">{user.email}</span>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.roleColor}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="text-[#4c739a] text-sm">{user.date}</span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-[#0d141b] dark:text-white font-semibold text-sm">{user.orders}</span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button className="p-1.5 text-[#4c739a] hover:text-[#137fec] hover:bg-[#137fec]/10 rounded-md transition-colors" title="Ver Perfil">
                              <span className="material-symbols-outlined text-[20px]">account_circle</span>
                            </button>
                            <button className="p-1.5 text-[#4c739a] hover:text-[#137fec] hover:bg-[#137fec]/10 rounded-md transition-colors" title="Editar Rol">
                              <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
                            </button>
                            {user.role === 'Bloqueado' ? (
                              <button className="p-1.5 text-[#4c739a] hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/10 rounded-md transition-colors" title="Desbloquear Usuario">
                                <span className="material-symbols-outlined text-[20px]">lock_open</span>
                              </button>
                            ) : (
                              <button className="p-1.5 text-[#4c739a] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-md transition-colors" title="Bloquear Usuario">
                                <span className="material-symbols-outlined text-[20px]">block</span>
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between px-4 py-3 border-t border-[#e7edf3] dark:border-[#2d3a4b] bg-white dark:bg-[#1a2634]">
                <div className="flex flex-1 justify-between sm:hidden">
                  <button className="relative inline-flex items-center rounded-md border border-[#cfdbe7] bg-white px-4 py-2 text-sm font-medium text-[#0d141b] hover:bg-gray-50">Anterior</button>
                  <button className="relative ml-3 inline-flex items-center rounded-md border border-[#cfdbe7] bg-white px-4 py-2 text-sm font-medium text-[#0d141b] hover:bg-gray-50">Siguiente</button>
                </div>
                <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-[#4c739a]">
                      Mostrando <span className="font-medium text-[#0d141b] dark:text-white">1</span> a <span className="font-medium text-[#0d141b] dark:text-white">5</span> de <span className="font-medium text-[#0d141b] dark:text-white">1,248</span> usuarios
                    </p>
                  </div>
                  <div>
                    <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md shadow-sm">
                      <button className="relative inline-flex items-center rounded-l-md px-2 py-2 text-[#4c739a] ring-1 ring-inset ring-gray-300 dark:ring-[#405166] hover:bg-gray-50 dark:hover:bg-[#253241] focus:z-20 focus:outline-offset-0">
                        <span className="sr-only">Anterior</span>
                        <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                      </button>
                      <button className="relative z-10 inline-flex items-center bg-[#137fec] px-4 py-2 text-sm font-semibold text-white focus:z-20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#137fec]">1</button>
                      <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-[#0d141b] dark:text-white ring-1 ring-inset ring-gray-300 dark:ring-[#405166] hover:bg-gray-50 dark:hover:bg-[#253241] focus:z-20 focus:outline-offset-0">2</button>
                      <button className="relative inline-flex items-center px-4 py-2 text-sm font-semibold text-[#0d141b] dark:text-white ring-1 ring-inset ring-gray-300 dark:ring-[#405166] hover:bg-gray-50 dark:hover:bg-[#253241] focus:z-20 focus:outline-offset-0">3</button>
                      <button className="relative inline-flex items-center rounded-r-md px-2 py-2 text-[#4c739a] ring-1 ring-inset ring-gray-300 dark:ring-[#405166] hover:bg-gray-50 dark:hover:bg-[#253241] focus:z-20 focus:outline-offset-0">
                        <span className="sr-only">Siguiente</span>
                        <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                      </button>
                    </nav>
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

export default AdminUsers;