
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, MOCK_USERS } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Just for UI interaction
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    processLogin(email);
  };

  const processLogin = (emailToLogin: string) => {
    if (!emailToLogin) return;
    
    login(emailToLogin);
    
    // Redirect logic
    if (emailToLogin.includes('admin')) {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-[#0d141b] dark:text-slate-100 flex flex-col min-h-screen font-display">
      {/* Top Navigation (Simplified for Login) */}
      <header className="w-full border-b border-[#e7edf3] dark:border-slate-800 bg-white dark:bg-[#15202b] px-6 py-4">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
            <div className="h-10 md:h-12 w-auto overflow-hidden flex items-center">
              <img 
                alt="Aguardi Logo" 
                className="h-12 md:h-14 w-auto object-contain -ml-2 transform group-hover:scale-105 transition-transform" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByqUjl4Hv_S6m4_4HhBaNthvhhX-W_koH7etcZ0UP-Bs0u61LGWwuNWvIhLZvh-HNXMZ1FsFukZFhE5Ge_fbje0JPQmBfaD71pFQXvxkzgSNAPtgAwppkCFbJZIMwP476VxwwNvMhRWRevJ8T4CsLsjaE3wV0wwK3FKAATKK1Qt60zcicLPq6hIC8kxx23uR7C78ToYz91NI89yuD0Zirn9792e2gY0PW4gdBXASwGq8tM5wioUz815CYhK_qTapnyHtV-ogI4ntRI"
              />
            </div>
          </Link>
          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <a className="hidden sm:block text-slate-600 dark:text-slate-300 text-sm font-medium hover:text-[#137fec] transition-colors" href="#">Ayuda</a>
            <Link to="/register" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-9 px-4 bg-[#e7edf3] dark:bg-slate-700 text-[#0d141b] dark:text-slate-200 text-sm font-bold leading-normal tracking-[0.015em] hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
              <span className="truncate">Registrate</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className="bg-white dark:bg-[#15202b] rounded-2xl shadow-xl w-full max-w-[1000px] min-h-[600px] flex overflow-hidden border border-slate-100 dark:border-slate-800">
          
          {/* Left Side: Branding / Image */}
          <div className="hidden md:flex md:w-1/2 bg-slate-50 relative flex-col justify-between">
            <div className="absolute inset-0 z-0">
              <img 
                alt="Two children running in a field wearing sustainable fashion clothing" 
                className="w-full h-full object-cover opacity-90" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIoB0dyVZg2dD0lue6vzj3btLSoGXFPQyXyrApF7u9DKAyfIwBQPy-SC3OWlhNwxSOdQcZPfAkEnkyNyFDWvZD_HjHj5FOMSX09x3l8YXmYag4iuUGJDhHoMG8P-Z4NCqgEWRBYOD3IDLkhCKdA1w2ShEGzurKoRCqa2tjek2TLG3-QGfAW2IfD4HHXRFWeQPHaa1vG5XO9V0RE_meb7YOXaqt-cd4Fhsx49cMmJ9a-rDdW2vw93MAQMpa573op-zfwoHtP9sqrnGQ"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="relative z-10 p-10 mt-auto text-white">
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-green-400">eco</span>
                <span className="text-sm font-bold tracking-wider uppercase">Sostenibilidad</span>
              </div>
              <h3 className="text-3xl font-bold leading-tight mb-2">Moda con propósito.</h3>
              <p className="text-slate-200 text-sm leading-relaxed max-w-xs">
                Descubrí nuestra colección híbrida para niños y gala, diseñada pensando en el futuro.
              </p>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center bg-white dark:bg-[#15202b] overflow-y-auto">
            <div className="mb-8">
              <p className="text-[#0d141b] dark:text-white text-3xl font-black leading-tight tracking-[-0.033em]">¡Hola de nuevo!</p>
              <p className="text-[#4c739a] dark:text-slate-400 text-base font-normal leading-normal">Ingresá tus datos para continuar comprando.</p>
            </div>
            
            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              {/* Email Input */}
              <label className="flex flex-col w-full">
                <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal pb-2">Correo electrónico o usuario</p>
                <input 
                  className="flex w-full resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/20 border border-[#cfdbe7] dark:border-slate-600 bg-slate-50 dark:bg-slate-800 focus:border-[#137fec] h-12 placeholder:text-[#4c739a] px-4 text-base font-normal leading-normal transition-all" 
                  placeholder="admin@aguardi.com" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              
              {/* Password Input */}
              <label className="flex flex-col w-full">
                <div className="flex justify-between items-center pb-2">
                  <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal">Contraseña</p>
                  <a className="text-[#137fec] text-xs font-bold hover:underline" href="#">¿Olvidaste tu contraseña?</a>
                </div>
                <div className="relative flex w-full items-stretch rounded-lg">
                  <input 
                    className="flex w-full resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/20 border border-[#cfdbe7] dark:border-slate-600 bg-slate-50 dark:bg-slate-800 focus:border-[#137fec] h-12 placeholder:text-[#4c739a] pl-4 pr-12 text-base font-normal leading-normal transition-all" 
                    placeholder="Ingresá tu contraseña" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <div className="absolute right-0 top-0 h-full flex items-center pr-3 cursor-pointer text-[#4c739a] hover:text-[#137fec] transition-colors">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </div>
                </div>
              </label>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4 mt-2">
                <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-4 bg-[#137fec] hover:bg-[#0f66bd] transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-sm shadow-blue-500/30" type="submit">
                  <span className="flex items-center gap-2">
                    Ingresar
                    <span className="material-symbols-outlined text-[18px]">login</span>
                  </span>
                </button>
              </div>
            </form>

            {/* Test Users Section */}
            <div className="mt-8 border-t border-slate-100 dark:border-slate-800 pt-6">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 text-center">Usuarios de Prueba (Demo)</p>
              <div className="grid grid-cols-1 gap-3">
                {MOCK_USERS.slice(0, 2).map((user, idx) => (
                  <button 
                    key={idx}
                    onClick={() => processLogin(user.email)}
                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-[#137fec] dark:hover:border-[#137fec] hover:bg-blue-50/50 dark:hover:bg-slate-800/80 transition-all group text-left"
                  >
                    <div className="size-10 rounded-full overflow-hidden bg-slate-200 shrink-0">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover"/>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#137fec]/10 text-[#137fec] font-bold">
                          {user.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-800 dark:text-white truncate">{user.name}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                          {user.role}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500 truncate">{user.email}</span>
                    </div>
                    <span className="material-symbols-outlined text-slate-300 group-hover:text-[#137fec] transition-colors">login</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-[#4c739a] dark:text-slate-400 text-sm">
                ¿No tenés una cuenta en Aguardi? 
                <Link to="/register" className="text-[#0d141b] dark:text-white font-bold hover:text-[#137fec] transition-colors ml-1">Registrate</Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-[#4c739a] dark:text-slate-500 text-xs">
        <p>© 2024 Aguardi. Todos los derechos reservados.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a className="hover:text-[#137fec]" href="#">Privacidad</a>
          <a className="hover:text-[#137fec]" href="#">Términos</a>
        </div>
      </footer>
    </div>
  );
};

export default Login;
