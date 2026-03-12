"use client"

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(0,102,255,0.15),transparent_60%),radial-gradient(ellipse_at_80%_20%,rgba(139,92,246,0.1),transparent_50%),radial-gradient(ellipse_at_50%_80%,rgba(0,212,255,0.08),transparent_50%)]" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#00d4ff" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating orbs */}
      <div className="animate-float absolute top-[15%] left-[10%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.2),transparent_70%)] blur-xl" />
      <div className="animate-float-delayed absolute right-[5%] bottom-[20%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.12),transparent_70%)] blur-xl" />
      <div className="animate-float absolute top-[60%] left-[40%] h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.15),transparent_70%)] blur-xl" style={{ animationDelay: '4s' }} />

      {/* Scanning line */}
      <div className="animate-pulse-glow absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent" />
      <div className="animate-pulse-glow absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" style={{ animationDelay: '1.5s' }} />
    </div>
  )
}
