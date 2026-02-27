import { useNavigate } from 'react-router-dom'
import { LogOut, User } from 'lucide-react'
import Logo from './Logo'
import { useAppContext } from '../context/AppContext'

export default function Header() {
  const { currentUser, currentRole, logout } = useAppContext()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-card px-6 shadow-sm">
      <Logo size="sm" showSubtitle={false} />
      {currentUser && (
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-1.5">
            <User size={16} className="text-primary" />
            <span className="text-sm font-medium text-secondary-foreground">
              {currentUser}
            </span>
            <span className="rounded-md bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase text-primary-foreground">
              {currentRole}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      )}
    </header>
  )
}
