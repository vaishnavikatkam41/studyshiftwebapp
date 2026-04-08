import { useState } from 'react'
import { Clock, Check, X } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function WorkHours() {
  const { workHours, updateWorkHourStatus } = useAppContext()
  const [submitError, setSubmitError] = useState('')

  const handleStatusUpdate = async (id: string, status: 'Approved' | 'Rejected') => {
    setSubmitError('')
    try {
      await updateWorkHourStatus(id, status)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to update work hours')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Work Hours Review</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and approve student submitted work hours.
        </p>
      </div>

      {submitError && <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{submitError}</div>}

      {workHours.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <Clock size={40} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No work hours submitted yet.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 font-semibold text-foreground">Student</th>
                <th className="px-6 py-3 font-semibold text-foreground">Date</th>
                <th className="px-6 py-3 font-semibold text-foreground">Hours</th>
                <th className="px-6 py-3 font-semibold text-foreground">Method</th>
                <th className="px-6 py-3 font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[...workHours].reverse().map(h => (
                <tr key={h.id} className="border-b border-border last:border-b-0">
                  <td className="px-6 py-4 font-medium text-card-foreground">{h.studentUsername}</td>
                  <td className="px-6 py-4 text-muted-foreground">{h.date}</td>
                  <td className="px-6 py-4 text-card-foreground">{h.hours}</td>
                  <td className="px-6 py-4">
                    <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                      {h.method}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        h.status === 'Approved'
                          ? 'bg-success/10 text-success'
                          : h.status === 'Rejected'
                          ? 'bg-destructive/10 text-destructive'
                          : 'bg-warning/10 text-warning'
                      }`}
                    >
                      {h.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {h.status === 'Pending' ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleStatusUpdate(h.id, 'Approved')}
                          className="flex items-center gap-1 rounded-md bg-success/10 px-3 py-1.5 text-xs font-semibold text-success transition-colors hover:bg-success/20"
                        >
                          <Check size={14} />
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(h.id, 'Rejected')}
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
