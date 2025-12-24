
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { ProductCategory } from '../types';

const AddProduct: React.FC = () => {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'daily-kid' as ProductCategory,
    stock: '',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEHnsXJil7jomaK0smkRzZpJlj2w-PXqM_UYQFcbK7Qo16oezNcaO0tCXyGEIx5mwYzJeD6jBAQK6swhYdXWj9lnMGXiJiey9yGUDJeRof6oXOzAZa2lBhhwIBj1R65Ykrv3TSihwZWLRUpXQ8SsI-O1NHZxf23fBhyb7GDBBEuRjx969n9NQWcdrwBq1DR9HZOBQyN6BeZByCIL1hZ4v9IZq5MxraZ9IhJ-nwFPpdf3k3cj--XgJ8Oa0NCLqMJ-58I-0oOrJmI1Qa', // Default image for demo
    ecoFriendly: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    addProduct({
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      image: formData.image,
      ecoFriendly: formData.ecoFriendly
    });
    navigate('/admin/products');
  };

  return (
    <div className="bg-[#f6f7f8] dark:bg-[#101922] text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans transition-colors duration-200">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors">
        <div className="px-6 md:px-10 py-3 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/admin" className="flex items-center gap-3 text-slate-900 dark:text-white group">
              <div className="size-8 bg-[#137fec] rounded-lg flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-all">
                <span className="material-symbols-outlined text-xl">shopping_bag</span>
              </div>
              <h2 className="text-lg font-bold tracking-tight">Aguardi Admin</h2>
            </Link>
          </div>
          <div className="flex items-center gap-6">
             <Link className="text-slate-600 dark:text-slate-400 hover:text-[#137fec] text-sm font-medium transition-colors" to="/admin">Dashboard</Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1400px] mx-auto px-4 md:px-10 py-8 transition-colors">
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight font-display">Añadir Nuevo Producto</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={handleSubmit} className="px-5 py-2.5 bg-[#137fec] hover:bg-[#137fec]/90 text-white text-sm font-bold rounded-lg shadow-sm hover:shadow-md transition-all flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">check</span>
                Publicar Producto
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <section className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 transition-colors">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nombre del Producto</label>
                  <input name="name" value={formData.name} onChange={handleChange} className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-[#137fec] focus:border-[#137fec] placeholder:text-slate-400 transition-shadow" placeholder="Ej: Vestido de Gala" type="text"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Descripción</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-[#137fec] focus:border-[#137fec] text-slate-900 dark:text-white placeholder:text-slate-400 p-4" rows={6}></textarea>
                </div>
              </div>
            </section>

            <section className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 transition-colors">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Precio Base (ARS)</label>
                  <input name="price" value={formData.price} onChange={handleChange} className="w-full pl-4 rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-[#137fec] focus:border-[#137fec] transition-shadow" type="number"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Stock</label>
                  <input name="stock" value={formData.stock} onChange={handleChange} className="w-full pl-4 rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-[#137fec] focus:border-[#137fec] transition-shadow" type="number"/>
                </div>
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-8">
            <section className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 transition-colors">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Organización</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Categoría</label>
                  <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-lg border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-[#137fec] focus:border-[#137fec] text-sm transition-shadow">
                    <option value="daily-kid">Moda Infantil (Diario)</option>
                    <option value="gala-woman">Gala Mujer</option>
                    <option value="gala-man">Gala Hombre</option>
                    <option value="accesorios">Accesorios</option>
                  </select>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddProduct;
