import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  PlusCircle,
  List,
  ClipboardCheck,
  Clock,
  MessageSquare,
} from 'lucide-react'
import Header from './Header'

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/post-job', icon: PlusCircle, label: 'Post Job', end: false },
  { to: '/admin/jobs-list', icon: List, label: 'Jobs List', end: false },
  { to: '/admin/manage-applications', icon: ClipboardCheck, label: 'Applications', end: false },
  { to: '/admin/work-hours', icon: Clock, label: 'Work Hours', end: false },
  { to: '/admin/feedback', icon: MessageSquare, label: 'Feedback', end: false },
]

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <aside className="hidden w-64 flex-col border-r border-sidebar-border bg-sidebar-bg md:flex">
          <nav className="flex flex-col gap-1 p-4">
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-widest text-sidebar-muted">
              Admin Menu
            </p>
            {navItems.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                      : 'text-sidebar-muted hover:bg-sidebar-accent/50 hover:text-sidebar-foreground'
                  }`
                }
              >
                <item.icon size={18} />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="flex-1 overflow-y-auto bg-background p-6">
          <Outlet />
        </main>
      </div>
      {/* Mobile nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-border bg-card py-2 md:hidden">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`
            }
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
