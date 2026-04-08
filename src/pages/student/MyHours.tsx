import { useState, useRef, useEffect } from 'react'
import { Clock, Play, Square, Save, Plus, CheckCircle, AlertCircle } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function MyHours() {
  const { workHours, addWorkHours, currentUser } = useAppContext()
  const myHours = workHours.filter(h => h.studentUsername === currentUser)

  // Timer state
  const [isRunning, setIsRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const intervalRef = useRef<number | null>(null)

  // Manual state
  const [manualDate, setManualDate] = useState('')
  const [manualHours, setManualHours] = useState('')
  const [manualError, setManualError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setElapsed(prev => prev + 1)
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const handleStart = () => setIsRunning(true)
  const handleStop = () => setIsRunning(false)

  const handleSaveTimer = async () => {
    if (elapsed < 60) return
    setSubmitError('')
    try {
      const hours = parseFloat((elapsed / 3600).toFixed(2))
      await addWorkHours({
        date: new Date().toISOString().split('T')[0],
        hours,
        method: 'timer',
      })
      setElapsed(0)
      setIsRunning(false)
      setSuccessMsg('Timer hours saved successfully!')
      setTimeout(() => setSuccessMsg(''), 3000)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to save timer hours')
    }
  }

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setManualError('')
    setSubmitError('')
    if (!manualDate) {
      setManualError('Date is required')
      return
    }
    const hours = parseFloat(manualHours)
    if (!manualHours || isNaN(hours) || hours <= 0) {
      setManualError('Enter valid hours (greater than 0)')
      return
    }
    try {
      await addWorkHours({
        date: manualDate,
        hours,
        method: 'manual',
      })
      setManualDate('')
      setManualHours('')
      setSuccessMsg('Manual hours submitted successfully!')
      setTimeout(() => setSuccessMsg(''), 3000)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit hours')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">My Hours</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Log your work hours using the timer or manual entry.
        </p>
      </div>

      {successMsg && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-success/10 px-4 py-3 text-sm font-medium text-success">
          <CheckCircle size={16} />
          {successMsg}
        </div>
      )}

      {submitError && <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{submitError}</div>}

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Timer */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
            <Clock size={20} className="text-primary" />
            Automatic Timer
          </h2>
          <div className="mb-6 text-center">
            <p className="font-mono text-5xl font-bold tracking-wider text-foreground">{formatTime(elapsed)}</p>
          </div>
          <div className="flex items-center justify-center gap-3">
            {!isRunning ? (
              <button
                onClick={handleStart}
                className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Play size={16} />
                Start
              </button>
            ) : (
              <button
                onClick={handleStop}
                className="flex items-center gap-2 rounded-lg bg-destructive px-6 py-2.5 text-sm font-semibold text-destructive-foreground transition-colors hover:bg-destructive/90"
              >
                <Square size={16} />
                Stop
              </button>
            )}
            <button
              onClick={handleSaveTimer}
              disabled={elapsed < 60}
              className="flex items-center gap-2 rounded-lg bg-secondary px-6 py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save size={16} />
              Save
            </button>
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Timer must run for at least 1 minute to save.
          </p>
        </div>

        {/* Manual Entry */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
            <Plus size={20} className="text-primary" />
            Manual Entry
          </h2>
          <form onSubmit={handleManualSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="manual-date" className="mb-1.5 block text-sm font-medium text-foreground">Date</label>
              <input
                id="manual-date"
                type="date"
                value={manualDate}
                onChange={e => setManualDate(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="manual-hours" className="mb-1.5 block text-sm font-medium text-foreground">Hours Worked</label>
              <input
                id="manual-hours"
                type="number"
                step="0.25"
                min="0"
                value={manualHours}
                onChange={e => setManualHours(e.target.value)}
                placeholder="e.g. 3.5"
                className="w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            {manualError && (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle size={12} />
                {manualError}
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Submit Hours
            </button>
          </form>
        </div>
      </div>

      {/* History */}
      <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-card-foreground">Hours History</h2>
        {myHours.length === 0 ? (
          <p className="text-sm text-muted-foreground">No hours logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 font-semibold text-foreground">Date</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Hours</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Method</th>
                  <th className="px-4 py-3 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {[...myHours].reverse().map(h => (
                  <tr key={h.id} className="border-b border-border last:border-b-0">
                    <td className="px-4 py-3 text-card-foreground">{h.date}</td>
                    <td className="px-4 py-3 text-card-foreground">{h.hours}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium capitalize text-muted-foreground">
                        {h.method}
                      </span>
                    </td>
                    <td className="px-4 py-3">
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
