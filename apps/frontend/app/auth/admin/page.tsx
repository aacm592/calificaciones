'use client'; // Añadir al inicio del archivo para usar hooks de React

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const formData = new FormData(e.currentTarget);
    const usuario = formData.get('usuario');
    const password = formData.get('password');

    try {
      const res = await fetch('/api/auth/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Redirigir al panel de control del administrador
        router.push('/admin/dashboard');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Error de conexión con el servidor.');
    }
  };

  return (
    <main className="min-h-screen bg-white flex flex-col">
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md bg-white border border-gray-200 shadow-lg rounded-xl p-8">
          
          <div className="text-center mb-8">
            <h2 className="text-[#0e2043] text-3xl font-bold tracking-tight mb-2">
              Acceso Administrativo
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* ... (mantén los inputs de usuario y password igual que antes) ... */}
            
            <div className="flex flex-col gap-2">
              <label htmlFor="usuario" className="text-sm font-semibold text-[#0e2043]">Usuario</label>
              <input type="text" id="usuario" name="usuario" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3462ac]" />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-semibold text-[#0e2043]">Contraseña</label>
              <input type="password" id="password" name="password" required className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3462ac]" />
            </div>

            {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}

            <button type="submit" className="w-full bg-[#223164] hover:bg-[#0e2043] text-white font-semibold py-3 rounded-lg shadow-md transition-colors mt-4">
              Iniciar Sesión
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-[#3462ac] hover:underline text-sm font-medium">
              ← Volver
            </Link>
          </div>
          
        </div>
      </div>
    </main>
  );
}