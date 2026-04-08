import { useState } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function PostJob() {
  const { addJob, currentUser } = useAppContext()
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('')
  const [hoursPerWeek, setHoursPerWeek] = useState('')
  const [salary, setSalary] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [successMsg, setSuccessMsg] = useState('')
  const [submitError, setSubmitError] = useState('')

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!title.trim()) newErrors.title = 'Job title is required'
    if (!department.trim()) newErrors.department = 'Department is required'
    if (!hoursPerWeek || Number(hoursPerWeek) <= 0) newErrors.hoursPerWeek = 'Enter valid hours per week'
    if (!salary || Number(salary) <= 0) newErrors.salary = 'Enter valid salary amount'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setSubmitError('')
    try {
      await addJob({
        title: title.trim(),
        department: department.trim(),
        hoursPerWeek: Number(hoursPerWeek),
        salary: Number(salary),
        postedBy: currentUser || 'admin',
      })
      setTitle('')
      setDepartment('')
      setHoursPerWeek('')
      setSalary('')
      setSuccessMsg('Job posted successfully!')
      setTimeout(() => setSuccessMsg(''), 3000)
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to post job')
    }
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Post a New Job</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Create a new work-study position for students.
        </p>
      </div>

      {successMsg && (
        <div className="mb-4 flex items-center gap-2 rounded-lg bg-success/10 px-4 py-3 text-sm font-medium text-success">
          <CheckCircle size={16} />
          {successMsg}
        </div>
      )}

      {submitError && <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive">{submitError}</div>}

      <div className="max-w-xl rounded-xl border border-border bg-card p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="job-title" className="mb-1.5 block text-sm font-medium text-foreground">
              Job Title <span className="text-destructive">*</span>
            </label>
            <input
              id="job-title"
              type="text"
              value={title}
              onChange={e => { setTitle(e.target.value); setErrors(p => ({...p, title: ''})) }}
              placeholder="e.g. Library Assistant"
              className={`w-full rounded-lg border px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 bg-background ${errors.title ? 'border-destructive' : 'border-input'}`}
            />
            {errors.title && (
              <p className="mt-1 flex items-center gap-1 text-xs text-destructive"><AlertCircle size={12} />{errors.title}</p>
            )}
          </div>

          <div>
            <label htmlFor="department" className="mb-1.5 block text-sm font-medium text-foreground">
              Department <span className="text-destructive">*</span>
            </label>
            <input
              id="department"
              type="text"
              value={department}
              onChange={e => { setDepartment(e.target.value); setErrors(p => ({...p, department: ''})) }}
              placeholder="e.g. Computer Science"
              className={`w-full rounded-lg border px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 bg-background ${errors.department ? 'border-destructive' : 'border-input'}`}
            />
            {errors.department && (
              <p className="mt-1 flex items-center gap-1 text-xs text-destructive"><AlertCircle size={12} />{errors.department}</p>
            )}
          </div>

          <div>
            <label htmlFor="hours-week" className="mb-1.5 block text-sm font-medium text-foreground">
              Hours per Week <span className="text-destructive">*</span>
            </label>
            <input
              id="hours-week"
              type="number"
              min="1"
              value={hoursPerWeek}
              onChange={e => { setHoursPerWeek(e.target.value); setErrors(p => ({...p, hoursPerWeek: ''})) }}
              placeholder="e.g. 10"
              className={`w-full rounded-lg border px-4 py-2.5 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 bg-background ${errors.hoursPerWeek ? 'border-destructive' : 'border-input'}`}
            />
            {errors.hoursPerWeek && (
              <p className="mt-1 flex items-center gap-1 text-xs text-destructive"><AlertCircle size={12} />{errors.hoursPerWeek}</p>
            )}
          </div>

          <div>
            <label htmlFor="salary" className="mb-1.5 block text-sm font-medium text-foreground">
              {'Salary (\u20B9 INR)'} <span className="text-destructive">*</span>
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">{'\u20B9'}</span>
              <input
                id="salary"
                type="number"
                min="1"
                value={salary}
                onChange={e => { setSalary(e.target.value); setErrors(p => ({...p, salary: ''})) }}
                placeholder="e.g. 5000"
                className={`w-full rounded-lg border py-2.5 pl-8 pr-16 text-sm text-foreground placeholder-muted-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 bg-background ${errors.salary ? 'border-destructive' : 'border-input'}`}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">INR</span>
            </div>
            {errors.salary && (
              <p className="mt-1 flex items-center gap-1 text-xs text-destructive"><AlertCircle size={12} />{errors.salary}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 w-full rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Post Job
          </button>
        </form>
      </div>
    </div>
  )
}
