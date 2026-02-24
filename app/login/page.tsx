'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError('Usuario o contraseña incorrectos')
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#7a0000] via-[#5a0000] to-[#2b0000] px-4">
      <div className="w-full max-w-md rounded-2xl overflow-hidden bg-neutral-100 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">

        {/* HEADER */}
        <div className="bg-[#d90429] text-center py-10 px-6">
          <div className="text-white text-sm tracking-[0.3em] mb-3">SFC</div>
          <h1 className="text-white text-2xl font-extrabold tracking-[0.2em]">
            PEÑA SEVILLISTA
          </h1>
          <p className="text-white text-xs tracking-[0.3em] mt-2">
            ÁREA PRIVADA DE SOCIOS
          </p>
        </div>

        {/* FORM */}
        <div className="p-6 space-y-4">

          {/* USUARIO */}
          <div>
            <label className="text-[11px] tracking-[0.25em] text-[#d90429] font-bold">
              USUARIO
            </label>
            <input
              type="email"
              placeholder="Tu nombre de usuario"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg border border-transparent bg-[#e9e9e9]
              focus:outline-none focus:border-[#e50914] focus:ring-2 focus:ring-[#e50914]/40 transition"
            />
          </div>

          {/* CONTRASEÑA */}
          <div>
            <label className="text-[11px] tracking-[0.25em] text-[#d90429] font-bold">
              CONTRASEÑA
            </label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg border border-transparent bg-[#e9e9e9]
              focus:outline-none focus:border-[#e50914] focus:ring-2 focus:ring-[#e50914]/40 transition"
            />
          </div>

          {/* ERROR */}
          {error && (
            <p className="text-red-600 text-sm text-center">{error}</p>
          )}

          {/* OLVIDASTE CONTRASEÑA */}
          <button
            className="w-full text-xs text-neutral-500 hover:text-[#e50914] transition"
            onClick={() => alert('Aquí irá recuperación de contraseña')}
          >
            ¿OLVIDASTE TU CONTRASEÑA?
          </button>

          {/* BOTÓN LOGIN */}
          <button
            onClick={handleLogin}
            className="w-full bg-[#e50914] text-white font-bold tracking-[0.3em] py-3 rounded-xl
            shadow-[0_10px_25px_rgba(229,9,20,0.4)]
            hover:shadow-[0_15px_35px_rgba(229,9,20,0.6)]
            hover:-translate-y-0.5
            active:translate-y-0
            transition-all duration-200"
          >
            ACCEDER
          </button>

          {/* NUEVO SOCIO */}
          <div className="text-center text-xs text-neutral-500 pt-2">
            ¿AÚN NO ERES MIEMBRO?{' '}
            <span className="text-[#e50914] font-semibold cursor-pointer hover:underline">
              Solicita tu alta aquí
            </span>
          </div>
        </div>

        {/* FOOTER */}
        <div className="bg-[#d90429] text-center text-white text-xs tracking-[0.3em] py-3">
          TEMPORADA 2025 - 26
        </div>
      </div>
    </div>
  )
}