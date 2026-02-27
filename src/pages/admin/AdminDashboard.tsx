import { Briefcase, FileText, Clock } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function AdminDashboard() {
  const { currentUser, jobs, applications, workHours } = useAppContext()

  const pendingApps = applications.filter(a => a.status === 'Pending')
  const pendingHours = workHours.filter(h => h.status === 'Pending')

  const stats = [
    {
      icon: Briefcase,
      label: 'Total Jobs',
      value: jobs.length,
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: FileText,
      label: 'Pending Applications',
      value: pendingApps.length,
      color: 'bg-warning/10 text-warning',
    },
    {
      icon: Clock,
      label: 'Hours to Review',
      value: pendingHours.length,
      color: 'bg-accent text-accent-foreground',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Admin Dashboard
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Welcome, <span className="font-medium text-primary">{currentUser}</span>. Manage work-study operations from here.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map(stat => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className={`rounded-lg p-3 ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-card-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Pending Applications */}
      <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Recent Pending Applications</h2>
        {pendingApps.length === 0 ? (
          <p className="text-sm text-muted-foreground">No pending applications at the moment.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {pendingApps.slice(0, 5).map(app => (
              <div
                key={app.id}
                className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{app.jobTitle}</p>
                  <p className="text-xs text-muted-foreground">by {app.studentUsername}</p>
                </div>
                <span className="rounded-full bg-warning/10 px-3 py-1 text-xs font-semibold text-warning">
                  Pending
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
