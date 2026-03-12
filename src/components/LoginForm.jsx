"use client"

import { useState } from "react"
import { Eye, EyeOff, User, Lock, ChevronDown, LogIn } from "lucide-react"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [role, setRole] = useState("")
  const [isRoleOpen, setIsRoleOpen] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    // Simulate login
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-12 sm:px-12 lg:px-16">
      <div className="w-full max-w-sm">
        {/* Logo icon */}
        <div className="mb-8 flex justify-center">
          <div className="glow-border flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-8 w-8 text-neon-cyan"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M3 21V7l9-4 9 4v14" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 21V11h6v10" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 7l9 4 9-4" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="7" cy="14" r="0.5" fill="currentColor" />
              <circle cx="17" cy="14" r="0.5" fill="currentColor" />
              <circle cx="7" cy="17" r="0.5" fill="currentColor" />
              <circle cx="17" cy="17" r="0.5" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="neon-text mb-2 font-mono text-xl font-bold tracking-wide text-foreground">
            Welcome Back
          </h2>
          <p className="text-sm text-muted-foreground">
            Sign in to access your dashboard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Username */}
          <div className="flex flex-col gap-2">
            <label htmlFor="username" className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Username
            </label>
            <div className="group relative">
              <User className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-neon-cyan" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                required
                className="glass-card h-12 w-full rounded-xl border border-border bg-transparent py-3 pr-4 pl-11 text-sm text-foreground placeholder-muted-foreground/50 transition-all duration-300 focus:border-neon-cyan/40 focus:shadow-[0_0_20px_rgba(0,212,255,0.15)] focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Password
            </label>
            <div className="group relative">
              <Lock className="absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors group-focus-within:text-neon-cyan" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="glass-card h-12 w-full rounded-xl border border-border bg-transparent py-3 pr-12 pl-11 text-sm text-foreground placeholder-muted-foreground/50 transition-all duration-300 focus:border-neon-cyan/40 focus:shadow-[0_0_20px_rgba(0,212,255,0.15)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-muted-foreground transition-colors hover:text-neon-cyan"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Role Select */}
          <div className="flex flex-col gap-2">
            <label htmlFor="role" className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              Role
            </label>
            <div className="relative">
              <button
                id="role"
                type="button"
                onClick={() => setIsRoleOpen(!isRoleOpen)}
                className="glass-card flex h-12 w-full items-center justify-between rounded-xl border border-border bg-transparent px-4 text-sm transition-all duration-300 focus:border-neon-cyan/40 focus:shadow-[0_0_20px_rgba(0,212,255,0.15)] focus:outline-none"
              >
                <span className={role ? "text-foreground" : "text-muted-foreground/50"}>
                  {role || "Select your role"}
                </span>
                <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${isRoleOpen ? "rotate-180" : ""}`} />
              </button>

              {isRoleOpen && (
                <div className="glass-card absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-neon-cyan/20 shadow-[0_0_30px_rgba(0,212,255,0.1)]">
                  {["User", "President"].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setRole(option)
                        setIsRoleOpen(false)
                      }}
                      className={`flex w-full items-center px-4 py-3 text-left text-sm transition-all duration-200 hover:bg-neon-cyan/10 hover:text-neon-cyan ${
                        role === option ? "bg-neon-cyan/10 text-neon-cyan" : "text-foreground/80"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="group relative mt-2 flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,212,255,0.35)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            {isLoading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span>Sign In</span>
              </>
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="mt-8 text-center text-xs text-muted-foreground/60">
          {"Secured by "}
          <span className="text-neon-cyan/70">SmartBuild</span>
          {" Platform v2.4"}
        </p>
      </div>
    </div>
  )
}
