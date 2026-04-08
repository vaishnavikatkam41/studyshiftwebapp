import { Briefcase, Building2, Clock, IndianRupee, CheckCircle } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'
import { useState } from 'react'

export default function BrowseJobs() {
  const { jobs, applications, applyForJob, currentUser } = useAppContext()
  const [appliedMsg, setAppliedMsg] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const hasApplied = (jobId: string) =>
    applications.some(a => a.jobId === jobId && a.studentUsername === currentUser)

  const handleApply = async (jobId: string, jobTitle: string) => {
    setSubmitError(null)
    try {
      await applyForJob(jobId)
      setAppliedMsg(jobTitle)
      setTimeout(() => setAppliedMsg(null), 3000)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit application')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Browse Jobs</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Explore available work-study positions and apply.
        </p>
      </div>

      {appliedMsg && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-success/10 px-4 py-3 text-sm font-medium text-success">
          <CheckCircle size={16} />
          Successfully applied for &quot;{appliedMsg}&quot;!
        </div>
      )}

      {submitError && <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{submitError}</div>}

      {jobs.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <Briefcase size={40} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No jobs available at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.map(job => {
            const applied = hasApplied(job.id)
            return (
              <div
                key={job.id}
                className="rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-semibold text-card-foreground">{job.title}</h3>
                <div className="mb-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 size={15} />
                    {job.department}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock size={15} />
                    {job.hoursPerWeek} hours/week
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <IndianRupee size={15} className="text-primary" />
                    {'\u20B9'} {job.salary.toLocaleString('en-IN')} INR
                  </div>
                </div>
                <button
                  onClick={() => handleApply(job.id, job.title)}
                  disabled={applied}
                  className={`w-full rounded-lg py-2.5 text-sm font-semibold transition-colors ${
                    applied
                      ? 'cursor-not-allowed bg-muted text-muted-foreground'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {applied ? 'Already Applied' : 'Apply Now'}
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
