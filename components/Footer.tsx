
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark py-16 px-4 md:px-10 lg:px-40 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-accent-yellow to-primary"></div>
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10">
        <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <img 
              alt="Aguardi Logo" 
              className="h-10 w-auto object-contain" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9vxJrMa9z-0kgzGyr4ABX3k5CDWR_P5_42WOim0RLHpP22MY8Aty5EhpR_1wTXgudUPj-1EGVgSqb-XiCLiPL0hwK9M3GiowOReF7m_KXwSl4Hym4GUdzL2YMLfWHd2zinMbSTRBeKuVn7UJ9OY8nXQOoHsANyo0qrQEHKHv-0ts8lTa3i-MExIWK-xdePJkBrKX4ruBUazfH2EVVWYXbS-5qkSGcanW5CxGcZ5VmUi3iL1cph0t4-kOhdT95XfM63BSNAjxRuoQ2"
            />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs leading-relaxed">
            El destino principal para moda infantil de alta rotación y vestimenta de gala exquisita para adultos.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 dark:text-white text-lg font-display">Catálogos</h4>
          <Link to="/catalog/daily" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Ropa Cotidiana (Bebés/Niños)</Link>
          <Link to="/catalog/gala" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Gala y Fiesta (Todos)</Link>
          <Link to="/catalog/gala" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Accesorios</Link>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 dark:text-white text-lg font-display">Compañía</h4>
          <Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Sobre Nosotros</Link>
          <Link to="/community" className="text-slate-600 dark:text-slate-400 hover:text-accent-green transition-colors text-sm">Sostenibilidad</Link>
          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Carreras</a>
          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Prensa</a>
        </div>
        
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-slate-900 dark:text-white text-lg font-display">Soporte</h4>
          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Centro de Ayuda</a>
          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Devoluciones</a>
          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Política de Privacidad</a>
          <a href="#" className="text-slate-600 dark:text-slate-400 hover:text-primary transition-colors text-sm">Términos</a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-400 text-sm">© {new Date().getFullYear()} Aguardi Inc. Todos los derechos reservados.</p>
        <div className="flex gap-4 text-slate-300">
          <span className="material-symbols-outlined text-3xl">credit_card</span>
          <span className="material-symbols-outlined text-3xl">payments</span>
          <span className="material-symbols-outlined text-3xl">account_balance</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
