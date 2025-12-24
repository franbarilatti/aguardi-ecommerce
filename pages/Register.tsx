
import React from 'react';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#0d141b] overflow-x-hidden antialiased min-h-screen flex flex-col">
      {/* Navigation specific to Register Page */}
      <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e7edf3] bg-white/80 backdrop-blur-md px-6 py-3 lg:px-10 dark:border-gray-800 dark:bg-background-dark/90">
        <div className="flex items-center gap-4 text-[#0d141b] dark:text-white">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity group">
            <div className="h-10 md:h-12 w-auto overflow-hidden flex items-center">
              <img 
                alt="Aguardi Logo" 
                className="h-12 md:h-14 w-auto object-contain -ml-2 transform group-hover:scale-105 transition-transform" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByqUjl4Hv_S6m4_4HhBaNthvhhX-W_koH7etcZ0UP-Bs0u61LGWwuNWvIhLZvh-HNXMZ1FsFukZFhE5Ge_fbje0JPQmBfaD71pFQXvxkzgSNAPtgAwppkCFbJZIMwP476VxwwNvMhRWRevJ8T4CsLsjaE3wV0wwK3FKAATKK1Qt60zcicLPq6hIC8kxx23uR7C78ToYz91NI89yuD0Zirn9792e2gY0PW4gdBXASwGq8tM5wioUz815CYhK_qTapnyHtV-ogI4ntRI"
              />
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm font-medium text-slate-600 sm:block dark:text-slate-400">¿Ya tenés cuenta?</span>
          <Link to="/login" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#137fec]/10 text-[#137fec] hover:bg-[#137fec]/20 transition-colors text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Iniciar Sesión</span>
          </Link>
        </div>
      </header>

      <div className="flex flex-1 w-full flex-col lg:flex-row">
        {/* Left Side: Hero Image */}
        <div className="relative hidden w-full lg:block lg:w-5/12 xl:w-1/2">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
          <img 
            alt="Niño sonriendo con ropa sostenible en un campo abierto bajo la luz del sol" 
            className="h-full w-full object-cover absolute inset-0" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFRcrrTTjjG2f6zasV9q57IQrhLNkE6e3hqoUYIg8kP6TmKnNGPaXuofBfsuRN_tWiBNvWsJI4DJ0ZSWyhUIGDnOGVBx93BsPCF-Ai4-oLA__23pNPZWX-TUs3QkM-BT5qexmoUoMLfjigUqxscWo0aMuvqas8pFC9jhfLMtlsYVE6zNKnIuMQB3srYetF9KiAjxB96QXbjkuMI73_bAbOX3YrsX5qi6hM2qc19HdAlp8QTs5SkFSmfKsL-asQqvof-hV7h7sRu9Ju"
          />
          <div className="absolute bottom-0 left-0 z-20 p-12 text-white">
            <div className="mb-4 inline-flex items-center rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
              <span className="material-symbols-outlined mr-2 text-sm">eco</span>
              <span className="text-xs font-bold uppercase tracking-wider">Sostenible &amp; Seguro</span>
            </div>
            <h2 className="mb-2 text-4xl font-bold leading-tight">Moda que cuida el futuro</h2>
            <p className="max-w-md text-lg text-white/90">Únete a la comunidad líder en Argentina de moda circular infantil y gala consciente.</p>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div className="flex w-full flex-1 flex-col justify-center px-4 py-10 sm:px-12 lg:w-7/12 lg:px-16 xl:w-1/2 bg-white dark:bg-background-dark">
          <div className="mx-auto w-full max-w-[560px]">
            <div className="mb-8 text-center sm:text-left">
              <h1 className="text-[#0d141b] dark:text-white tracking-tight text-[32px] font-bold leading-tight mb-2">Creá tu cuenta</h1>
              <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">Completá tus datos para unirte a Aguardi.</p>
            </div>
            
            <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
              {/* Name Row */}
              <div className="flex flex-col gap-5 sm:flex-row">
                <label className="flex flex-1 flex-col">
                  <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal pb-2">Nombre</p>
                  <input 
                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/50 border border-[#cfdbe7] dark:border-gray-700 bg-slate-50 dark:bg-gray-800 h-12 placeholder:text-[#4c739a] dark:placeholder:text-slate-500 p-[15px] text-base font-normal leading-normal transition-all" 
                    placeholder="Juan" 
                    required 
                    type="text"
                  />
                </label>
                <label className="flex flex-1 flex-col">
                  <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal pb-2">Apellido</p>
                  <input 
                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/50 border border-[#cfdbe7] dark:border-gray-700 bg-slate-50 dark:bg-gray-800 h-12 placeholder:text-[#4c739a] dark:placeholder:text-slate-500 p-[15px] text-base font-normal leading-normal transition-all" 
                    placeholder="Pérez" 
                    required 
                    type="text"
                  />
                </label>
              </div>

              {/* Email */}
              <label className="flex flex-col">
                <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal pb-2">Correo Electrónico</p>
                <div className="relative">
                  <input 
                    className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/50 border border-[#cfdbe7] dark:border-gray-700 bg-slate-50 dark:bg-gray-800 h-12 placeholder:text-[#4c739a] dark:placeholder:text-slate-500 pl-[15px] pr-10 text-base font-normal leading-normal transition-all" 
                    placeholder="nombre@ejemplo.com" 
                    required 
                    type="email"
                  />
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">mail</span>
                </div>
              </label>

              {/* Passwords */}
              <div className="flex flex-col gap-5 sm:flex-row">
                <label className="flex flex-1 flex-col">
                  <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal pb-2">Contraseña</p>
                  <div className="relative">
                    <input 
                      className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/50 border border-[#cfdbe7] dark:border-gray-700 bg-slate-50 dark:bg-gray-800 h-12 placeholder:text-[#4c739a] dark:placeholder:text-slate-500 p-[15px] text-base font-normal leading-normal transition-all" 
                      placeholder="••••••••" 
                      required 
                      type="password"
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-500">Mínimo 8 caracteres</p>
                </label>
                <label className="flex flex-1 flex-col">
                  <p className="text-[#0d141b] dark:text-slate-200 text-sm font-medium leading-normal pb-2">Confirmar Contraseña</p>
                  <div className="relative">
                    <input 
                      className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#137fec]/50 border border-[#cfdbe7] dark:border-gray-700 bg-slate-50 dark:bg-gray-800 h-12 placeholder:text-[#4c739a] dark:placeholder:text-slate-500 p-[15px] text-base font-normal leading-normal transition-all" 
                      placeholder="••••••••" 
                      required 
                      type="password"
                    />
                  </div>
                </label>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 py-2">
                <div className="flex h-6 items-center">
                  <input className="h-5 w-5 rounded border-gray-300 text-[#137fec] focus:ring-[#137fec]" id="terms" required type="checkbox"/>
                </div>
                <div className="text-sm leading-6">
                  <label className="font-normal text-slate-600 dark:text-slate-300" htmlFor="terms">
                      Acepto los <a className="font-semibold text-[#137fec] hover:underline" href="#">Términos y Condiciones</a> y la <a className="font-semibold text-[#137fec] hover:underline" href="#">Política de Privacidad</a> de Aguardi.
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[#137fec] h-12 px-4 text-white hover:bg-blue-600 transition-colors text-base font-bold leading-normal tracking-[0.015em] shadow-sm shadow-blue-200 dark:shadow-none" type="submit">
                <span className="truncate">Registrarme</span>
                <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
              </button>

              {/* Divider */}
              <div className="relative my-4">
                <div aria-hidden="true" className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm font-medium leading-6">
                  <span className="bg-white dark:bg-background-dark px-4 text-slate-500">O registrate con</span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-4">
                <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#cfdbe7] dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2.5 text-sm font-semibold text-[#0d141b] dark:text-white hover:bg-slate-50 dark:hover:bg-gray-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cfdbe7]" type="button">
                  <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24">
                    <path clipRule="evenodd" d="M12.0003 20.45c4.6667 0 8.5833-3.2083 9.9583-7.5833h-9.9583v-3.75h14.0416c.125.625.2083 1.2917.2083 2C26.25 19.4167 19.8336 24.75 12.0003 24.75c-7.0416 0-12.75-5.7084-12.75-12.75s5.7084-12.75 12.75-12.75c3.25 0 6.2084 1.125 8.5417 3l-3.2083 3.0833C15.8336 4.3333 14.042 3.75 12.0003 3.75c-4.6667 0-8.5833 3.2083-9.9583 7.5833H12.0003v3.75H2.042c1.375 4.375 5.2916 7.5833 9.9583 7.5833z" fill="currentColor" fillRule="evenodd" style={{fill: '#EA4335'}}></path>
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                  </svg>
                  <span className="text-sm font-semibold leading-6">Google</span>
                </button>
                <button className="flex w-full items-center justify-center gap-3 rounded-lg border border-[#cfdbe7] dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2.5 text-sm font-semibold text-[#0d141b] dark:text-white hover:bg-slate-50 dark:hover:bg-gray-700 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cfdbe7]" type="button">
                  <svg aria-hidden="true" className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                    <path clipRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fillRule="evenodd"></path>
                  </svg>
                  <span className="text-sm font-semibold leading-6">Facebook</span>
                </button>
              </div>

              <div className="mt-4 text-center block sm:hidden">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    ¿Ya tenés cuenta? 
                    <Link className="font-semibold text-[#137fec] hover:text-blue-600 transition-colors ml-1" to="/login">Iniciá sesión</Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
