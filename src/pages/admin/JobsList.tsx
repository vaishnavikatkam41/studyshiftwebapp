import { Briefcase } from 'lucide-react'
import { useAppContext } from '../../context/AppContext'

export default function JobsList() {
  const { jobs } = useAppContext()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Jobs List</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View all posted work-study positions.
        </p>
      </div>

      {jobs.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-12 text-center">
          <Briefcase size={40} className="mx-auto mb-3 text-muted-foreground" />
          <p className="text-muted-foreground">No jobs posted yet.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-6 py-3 font-semibold text-foreground">Title</th>
                <th className="px-6 py-3 font-semibold text-foreground">Department</th>
                <th className="px-6 py-3 font-semibold text-foreground">Hours/Week</th>
                <th className="px-6 py-3 font-semibold text-foreground">Salary</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job.id} className="border-b border-border last:border-b-0">
                  <td className="px-6 py-4 font-medium text-card-foreground">{job.title}</td>
                  <td className="px-6 py-4 text-muted-foreground">{job.department}</td>
                  <td className="px-6 py-4 text-muted-foreground">{job.hoursPerWeek}</td>
                  <td className="px-6 py-4 font-semibold text-card-foreground">
                    {'\u20B9'} {job.salary.toLocaleString('en-IN')} INR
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
