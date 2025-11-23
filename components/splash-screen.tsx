"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(onComplete, 500)
    }, 3000)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary/85 to-secondary transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-8 animate-in fade-in zoom-in duration-1000">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-secondary/40 blur-2xl rounded-full animate-pulse" />
          <div className="relative bg-white/10 backdrop-blur-md p-8 rounded-3xl border-2 border-white/20 overflow-hidden shadow-2xl">
            <Image
              src="/images/logo-fazenda-paraiso.png"
              alt="Logo Fazenda Paraíso"
              width={220}
              height={260}
              className="rounded-2xl animate-in spin-in duration-1200 drop-shadow-lg"
              priority
            />
          </div>
        </div>

        <div className="text-center space-y-3 max-w-sm px-6">
          <h1 className="text-4xl font-bold text-white tracking-tight drop-shadow-lg">Seringal</h1>
          <p className="text-xl text-white/90 font-semibold drop-shadow">Fazenda Paraíso</p>
          <p className="text-base text-white/75 drop-shadow">Gestão e Produção</p>
        </div>

        <div className="flex gap-2 mt-6">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.3s] shadow-lg" />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce [animation-delay:-0.15s] shadow-lg" />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce shadow-lg" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-secondary/50 via-secondary/25 to-transparent" />
    </div>
  )
}
