import { useState } from 'react'
import { ClipboardCheck, Check, X } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function ManageApplications() {
  const { applications, updateApplicationStatus } = useAppContext()
  const [submitError, setSubmitError] = useState('')

  const handleStatusUpdate = async (id: string, status: 'Approved' | 'Rejected') => {
    setSubmitError('')
    try {
      await updateApplicationStatus(id, status)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to update application')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Manage Applications</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and process student job applications.
        </p>
      </div>

      {submitError && <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{submitError}</div>}

      {applications.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <ClipboardCheck size={40} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No applications received yet.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 font-semibold text-foreground">Student</th>
                <th className="px-6 py-3 font-semibold text-foreground">Job Title</th>
                <th className="px-6 py-3 font-semibold text-foreground">Date</th>
                <th className="px-6 py-3 font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id} className="border-b border-border last:border-b-0">
                  <td className="px-6 py-4 font-medium text-card-foreground">{app.studentUsername}</td>
                  <td className="px-6 py-4 text-muted-foreground">{app.jobTitle}</td>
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
                  <td className="px-6 py-4">
                    {app.status === 'Pending' ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStatusUpdate(app.id, 'Approved')}
                          className="flex items-center gap-1 rounded-md bg-success/10 px-3 py-1.5 text-xs font-semibold text-success transition-colors hover:bg-success/20"
                        >
                          <Check size={14} />
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(app.id, 'Rejected')}
                          className="flex items-center gap-1 rounded-md bg-destructive/10 px-3 py-1.5 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/20"
                        >
                          <X size={14} />
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">Processed</span>
                    )}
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
