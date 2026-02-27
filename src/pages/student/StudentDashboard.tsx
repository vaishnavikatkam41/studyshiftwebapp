import { Briefcase, Clock, FileText } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function StudentDashboard() {
  const { currentUser, jobs, applications, workHours } = useAppContext()

  const myApps = applications.filter(a => a.studentUsername === currentUser)
  const myHours = workHours.filter(h => h.studentUsername === currentUser)
  const pendingApps = myApps.filter(a => a.status === 'Pending')
  const totalHoursLogged = myHours.reduce((sum, h) => sum + h.hours, 0)

  const stats = [
    {
      icon: Briefcase,
      label: 'Available Jobs',
      value: jobs.length,
      color: 'bg-primary/10 text-primary',
    },
    {
      icon: Clock,
      label: 'Hours Logged',
      value: totalHoursLogged.toFixed(1),
      color: 'bg-warning/10 text-warning',
    },
    {
      icon: FileText,
      label: 'Pending Applications',
      value: pendingApps.length,
      color: 'bg-accent text-accent-foreground',
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Welcome back, <span className="text-primary">{currentUser}</span>
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Here is an overview of your work-study activity.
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

      {/* Recent Applications */}
      <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Recent Applications</h2>
        {myApps.length === 0 ? (
          <p className="text-sm text-muted-foreground">No applications yet. Browse jobs to get started!</p>
        ) : (
          <div className="flex flex-col gap-3">
            {myApps.slice(-5).reverse().map(app => (
              <div
                key={app.id}
                className="flex items-center justify-between rounded-lg bg-muted/50 px-4 py-3"
              >
                <span className="text-sm font-medium text-foreground">{app.jobTitle}</span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    app.status === 'Approved'
                      ? 'bg-success/10 text-success'
                      : app.status === 'Rejected'
                      ? 'bg-destructive/10 text-destructive'
                      : 'bg-warning/10 text-warning'
                  }`}
                >
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
