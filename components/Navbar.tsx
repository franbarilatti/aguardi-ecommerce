
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isAdmin } = useAuth();
  const { cart } = useCart();
  
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 dark:border-slate-800 bg-white/90 dark:bg-background-dark/95 backdrop-blur-md shadow-sm transition-all">
      <div className="px-4 md:px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4 lg:gap-8">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-1 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
            <div className="h-10 md:h-12 w-auto overflow-hidden flex items-center">
              <img 
                alt="Aguardi Logo" 
                className="h-12 md:h-14 w-auto object-contain -ml-2 transform group-hover:scale-105 transition-transform" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByqUjl4Hv_S6m4_4HhBaNthvhhX-W_koH7etcZ0UP-Bs0u61LGWwuNWvIhLZvh-HNXMZ1FsFukZFhE5Ge_fbje0JPQmBfaD71pFQXvxkzgSNAPtgAwppkCFbJZIMwP476VxwwNvMhRWRevJ8T4CsLsjaE3wV0wwK3FKAATKK1Qt60zcicLPq6hIC8kxx23uR7C78ToYz91NI89yuD0Zirn9792e2gY0PW4gdBXASwGq8tM5wioUz815CYhK_qTapnyHtV-ogI4ntRI"
              />
            </div>
          </Link>
          
          <nav className="hidden lg:flex items-center gap-6">
            <Link to="/catalog/daily" className="text-slate-700 dark:text-slate-300 hover:text-secondary dark:hover:text-secondary text-sm font-bold transition-colors font-display">Bebés y Niños (Diario)</Link>
            <Link to="/catalog/gala" className="text-slate-700 dark:text-slate-300 hover:text-secondary dark:hover:text-secondary text-sm font-bold transition-colors font-display">Gala & Eventos</Link>
            <Link to="/catalog/gala" className="text-slate-700 dark:text-slate-300 hover:text-secondary dark:hover:text-secondary text-sm font-bold transition-colors font-display">Accesorios</Link>
            {isAdmin && (
               <Link to="/admin" className="text-primary hover:text-primary-hover text-sm font-bold transition-colors font-display">
                 Panel Admin
               </Link>
            )}
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden md:flex w-full max-w-xs mr-2">
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input 
                className="block w-full rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2 pl-10 pr-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-primary" 
                placeholder="Buscar..." 
                type="text"
              />
            </div>
          </div>
          
          <button 
            className="md:hidden flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
          >
            <span className="material-symbols-outlined">search</span>
          </button>
          
          <Link to="/checkout" className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-secondary/10 dark:hover:bg-slate-700 text-slate-700 dark:text-white hover:text-secondary transition-colors relative group">
            <span className="material-symbols-outlined">shopping_bag</span>
            {cartItemCount > 0 && (
              <span className="absolute top-2 right-2 size-2.5 bg-secondary rounded-full group-hover:scale-125 transition-transform flex items-center justify-center text-[8px] text-white font-bold"></span>
            )}
          </Link>

          {/* User Auth Section */}
          {user ? (
            <Link to="/profile" className="flex size-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-primary/10 dark:hover:bg-slate-700 text-slate-700 dark:text-white hover:text-primary transition-colors overflow-hidden border border-transparent hover:border-primary">
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover"/>
              ) : (
                <span className="material-symbols-outlined">account_circle</span>
              )}
            </Link>
          ) : (
            <div className="hidden md:flex items-center gap-2 ml-2">
              <Link 
                to="/login" 
                className="text-slate-700 dark:text-slate-200 hover:text-primary font-bold text-sm px-4 py-2 transition-colors whitespace-nowrap"
              >
                Iniciar Sesión
              </Link>
              <Link 
                to="/register" 
                className="bg-primary hover:bg-primary-hover text-white rounded-lg px-5 py-2.5 text-sm font-bold transition-all shadow-sm hover:shadow-md whitespace-nowrap flex items-center gap-1"
              >
                Registrarse
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shadow-xl flex flex-col p-4 gap-2 animate-fadeIn max-h-[calc(100vh-80px)] overflow-y-auto">
            {/* Mobile Search */}
            <div className="relative w-full md:hidden mb-2">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input 
                className="block w-full rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 py-2.5 pl-10 pr-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary focus:border-primary" 
                placeholder="Buscar productos..." 
                type="text"
              />
            </div>

            <Link 
              to="/catalog/daily" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="material-symbols-outlined text-primary">child_care</span>
              Bebés y Niños (Diario)
            </Link>
            <Link 
              to="/catalog/gala" 
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="material-symbols-outlined text-secondary">diamond</span>
              Gala & Eventos
            </Link>
            
            {isAdmin && (
              <Link 
                to="/admin" 
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 text-primary font-bold transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <span className="material-symbols-outlined">grid_view</span>
                Panel Admin
              </Link>
            )}

            {/* Mobile Auth Buttons */}
            {!user && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                <Link 
                  to="/login"
                  className="w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white font-bold text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Iniciar Sesión
                </Link>
                <Link 
                  to="/register"
                  className="w-full py-3 px-4 rounded-xl bg-primary text-white font-bold text-center hover:bg-primary-hover shadow-md transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Registrarse en Aguardi
                </Link>
              </div>
            )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
