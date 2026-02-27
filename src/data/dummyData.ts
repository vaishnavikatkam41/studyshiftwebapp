import type { Job, Application, WorkHour, FeedbackMessage } from '../context/AppContext'

export const dummyJobs: Job[] = [
  {
    id: '1',
    title: 'Library Assistant',
    department: 'Central Library',
    hoursPerWeek: 10,
    salary: 5000,
    postedBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Lab Technician Helper',
    department: 'Computer Science',
    hoursPerWeek: 15,
    salary: 7500,
    postedBy: 'admin',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Campus Tour Guide',
    department: 'Admissions Office',
    hoursPerWeek: 8,
    salary: 4000,
    postedBy: 'admin',
    createdAt: new Date().toISOString(),
  },
]

export const dummyApplications: Application[] = []

export const dummyWorkHours: WorkHour[] = []

export const dummyFeedback: FeedbackMessage[] = []
