import { AnimatedBackground } from "@/components/animated-background"
import { HeroPanel } from "@/components/hero-panel"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <main className="relative flex min-h-svh flex-col bg-background lg:flex-row">
      <AnimatedBackground />

      {/* Left side — Hero / Illustration */}
      <section className="relative z-10 flex w-full items-center justify-center border-b border-border lg:w-1/2 lg:border-r lg:border-b-0">
        <HeroPanel />
      </section>

      {/* Right side — Login form */}
      <section className="relative z-10 flex w-full items-center justify-center lg:w-1/2">
        <LoginForm />
      </section>
    </main>
  )
}
