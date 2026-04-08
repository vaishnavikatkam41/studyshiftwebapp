import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle } from 'lucide-react'
import Logo from '../components/Logo'
import { useAppContext } from '../context/AppContext'

export default function LoginPage() {
  const { login, error } = useAppContext()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState<'student' | 'admin'>('student')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({})
  const [submitError, setSubmitError] = useState('')

  const validate = () => {
    const newErrors: { username?: string; password?: string } = {}
    if (!username.trim()) {
      newErrors.username = 'Username is required'
    }
    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length <= 6) {
      newErrors.password = 'Password must be more than 6 characters'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitError('')
    try {
      await login(username.trim(), password, role)
      navigate(role === 'student' ? '/student' : '/admin')
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to sign in')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo size="lg" />
        </div>
        <div className="rounded-xl border border-border bg-card p-8 shadow-lg">
          <h2 className="mb-1 text-center text-2xl font-bold text-foreground">Welcome Back</h2>
          <p className="mb-6 text-center text-sm text-muted-foreground">Sign in to your account</p>

          {/* Role Toggle */}
          <div className="mb-6 flex rounded-lg bg-muted p-1">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition-colors ${
                role === 'student'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`flex-1 rounded-md py-2 text-sm font-semibold transition-colors ${
                role === 'admin'
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Admin
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Username */}
            <div>
              <label htmlFor="username" className="mb-1.5 block text-sm font-medium text-foreground">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={e => {
                  setUsername(e.target.value)
                  if (errors.username) setErrors(prev => ({ ...prev, username: undefined }))
                }}
                placeholder="Enter your username"
                className={`w-full rounded-lg border px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                  errors.username ? 'border-destructive' : 'border-input'
                } bg-background`}
              />
              {errors.username && (
                <p className="mt-1 flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle size={12} />
                  {errors.username}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-foreground">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => {
                    setPassword(e.target.value)
                    if (errors.password) setErrors(prev => ({ ...prev, password: undefined }))
                  }}
                  placeholder="Enter your password"
                  className={`w-full rounded-lg border px-4 py-2.5 pr-10 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                    errors.password ? 'border-destructive' : 'border-input'
                  } bg-background`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle size={12} />
                  {errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              Sign In as {role === 'student' ? 'Student' : 'Admin'}
            </button>

            {(submitError || error) && (
              <p className="text-center text-sm text-destructive">{submitError || error}</p>
            )}
          </form>
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground">
          Student demo: `student1` / `student123` or `student2` / `student123`. Admin demo: `admin` / `admin123`.
        </p>
      </div>
    </div>
  )
}
