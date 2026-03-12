"use client"

import Image from "next/image"
import { Building2, Wifi, Shield, Zap } from "lucide-react"

const features = [
  { icon: Building2, label: "Smart Infrastructure" },
  { icon: Wifi, label: "IoT Connected" },
  { icon: Shield, label: "Secure Platform" },
  { icon: Zap, label: "Real-time Monitoring" },
]

export function HeroPanel() {
  return (
    <div className="relative flex h-full flex-col items-center justify-center overflow-hidden px-8 py-12 lg:px-12">
      {/* Decorative gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[rgba(0,102,255,0.1)] via-transparent to-[rgba(139,92,246,0.08)]" />

      {/* Smart city image */}
      <div className="animate-float relative z-10 mb-8 w-full max-w-md">
        <div className="glow-border relative overflow-hidden rounded-2xl">
          <Image
            src="/images/smart-city.jpg"
            alt="Futuristic smart city with connected buildings and digital infrastructure"
            width={600}
            height={400}
            className="h-auto w-full object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050a18]/80 via-transparent to-transparent" />
        </div>
      </div>

      {/* Title */}
      <div className="relative z-10 text-center">
        <h1 className="neon-text mb-3 font-mono text-2xl font-bold tracking-wider text-neon-cyan lg:text-3xl">
          Smart Building
        </h1>
        <p className="mb-8 text-sm tracking-widest text-muted-foreground uppercase">
          Automation & Monitoring System
        </p>
      </div>

      {/* Feature badges */}
      <div className="relative z-10 grid w-full max-w-sm grid-cols-2 gap-3">
        {features.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="glass-card flex items-center gap-2.5 rounded-xl px-4 py-3 transition-all duration-300 hover:border-neon-cyan/30 hover:shadow-[0_0_15px_rgba(0,212,255,0.15)]"
          >
            <Icon className="h-4 w-4 shrink-0 text-neon-cyan" />
            <span className="text-xs font-medium text-foreground/80">{label}</span>
          </div>
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent" />
    </div>
  )
}
