'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';

interface Grupo {
  id_grupo: number;
  nombre_grupo: string;
}

export default function AdminDashboard() {
  const [grupos, setGrupos] = useState<Grupo[]>([]);
  const [nuevoGrupo, setNuevoGrupo] = useState('');

  const handleAgregarGrupo = (e: React.FormEvent) => {
    e.preventDefault();
    if (nuevoGrupo.trim() === '') return;

    // Simulación temporal de ID autoincremental
    const nuevo = {
      id_grupo: Date.now(),
      nombre_grupo: nuevoGrupo.trim()
    };
    
    setGrupos([...grupos, nuevo]);
    setNuevoGrupo('');
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-grow max-w-5xl mx-auto w-full px-6 py-10">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#0e2043]">Gestión de Grupos</h1>
          <button className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg shadow-md text-sm font-semibold transition-colors">
            Limpiar Registros
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Formulario de Ingreso */}
          <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-fit">
            <h2 className="text-lg font-semibold text-[#0e2043] mb-4">Añadir Participante</h2>
            <form onSubmit={handleAgregarGrupo} className="flex flex-col gap-4">
              <div>
                <label htmlFor="nombreGrupo" className="text-sm font-medium text-gray-700 mb-2 block">
                  Nombre del Grupo Musical
                </label>
                <input
                  type="text"
                  id="nombreGrupo"
                  value={nuevoGrupo}
                  onChange={(e) => setNuevoGrupo(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3462ac] transition-all"
                  placeholder="Ej. Los Kjarkas"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-[#3462ac] hover:bg-[#223164] text-white font-semibold py-3 rounded-lg shadow-md transition-colors"
              >
                Registrar Grupo
              </button>
            </form>
          </div>

          {/* Listado en Tiempo Real */}
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-[#0e2043] mb-4">Grupos Registrados ({grupos.length})</h2>
            
            {grupos.length === 0 ? (
              <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                Aún no hay grupos registrados para el concurso.
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {grupos.map((grupo, index) => (
                  <li key={grupo.id_grupo} className="py-4 flex justify-between items-center px-2 hover:bg-gray-50 transition-colors rounded">
                    <div className="flex items-center gap-4">
                      <span className="bg-[#e8c766] text-[#0e2043] font-bold w-8 h-8 rounded-full flex items-center justify-center shadow-sm">
                        {index + 1}
                      </span>
                      <span className="font-medium text-gray-800 text-lg">{grupo.nombre_grupo}</span>
                    </div>
                    <button className="text-red-500 hover:text-red-700 text-sm font-semibold px-3 py-1 border border-transparent hover:border-red-200 rounded transition-all">
                      Eliminar
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}