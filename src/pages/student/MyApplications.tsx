import { FileText } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function MyApplications() {
  const { applications, currentUser } = useAppContext()
  const myApps = applications.filter(a => a.studentUsername === currentUser)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">My Applications</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Track the status of your job applications.
        </p>
      </div>

      {myApps.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <FileText size={40} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No applications yet. Browse jobs to get started!</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 font-semibold text-foreground">Job Title</th>
                <th className="px-6 py-3 font-semibold text-foreground">Applied Date</th>
                <th className="px-6 py-3 font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {myApps.map(app => (
                <tr key={app.id} className="border-b border-border last:border-b-0">
                  <td className="px-6 py-4 font-medium text-card-foreground">{app.jobTitle}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    {new Date(app.appliedAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-6 py-4">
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
