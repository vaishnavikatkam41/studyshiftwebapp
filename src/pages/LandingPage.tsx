import { Link } from 'react-router-dom'
import { ArrowRight, Briefcase, Clock, MessageSquare, Shield } from 'lucide-react'
import Logo from '../components/Logo'

const features = [
  {
    icon: Briefcase,
    title: 'Job Management',
    description: 'Browse and apply for on-campus work-study positions with ease.',
  },
  {
    icon: Clock,
    title: 'Hour Tracking',
    description: 'Log work hours with a timer or manual entry. Track everything in one place.',
  },
  {
    icon: MessageSquare,
    title: 'Two-Way Feedback',
    description: 'Communicate directly between students and administrators seamlessly.',
  },
  {
    icon: Shield,
    title: 'Admin Controls',
    description: 'Post jobs, manage applications, and review work hours all from one dashboard.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
        <Logo size="sm" />
        <Link
          to="/login"
          className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Sign In
        </Link>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center px-6 pb-20 pt-20 text-center">
        <div className="mb-4 inline-flex rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold text-secondary-foreground">
          For Students & Administrators
        </div>
        <h1 className="mb-4 max-w-3xl text-balance text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
          Manage Your <span className="text-primary">Work-Study</span> Program Effortlessly
        </h1>
        <p className="mb-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          StudyShift streamlines work-study coordination between students and administrators. Apply for jobs, track hours, and communicate in one unified platform.
        </p>
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get Started
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-card px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-widest text-primary">Features</h2>
          <p className="mb-12 text-center text-3xl font-bold text-foreground">Everything You Need</p>
          <div className="grid gap-6 md:grid-cols-2">
            {features.map(feature => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-background p-6 transition-shadow hover:shadow-md"
              >
                <div className="mb-4 inline-flex rounded-lg bg-secondary p-2.5">
                  <feature.icon size={22} className="text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 md:flex-row md:justify-between">
          <Logo size="sm" showSubtitle={false} />
          <p className="text-xs text-muted-foreground">
            StudyShift - Frontend Prototype. Built with React + Vite + TypeScript.
          </p>
        </div>
      </footer>
    </div>
  )
}
