import { createContext, useContext, useState, type ReactNode } from 'react'
import { dummyJobs, dummyApplications, dummyWorkHours, dummyFeedback } from '../data/dummyData'

export interface Job {
  id: string
  title: string
  department: string
  hoursPerWeek: number
  salary: number
  postedBy: string
  createdAt: string
}

export interface Application {
  id: string
  jobId: string
  jobTitle: string
  studentUsername: string
  status: 'Pending' | 'Approved' | 'Rejected'
  appliedAt: string
}

export interface WorkHour {
  id: string
  studentUsername: string
  date: string
  hours: number
  method: 'timer' | 'manual'
  status: 'Pending' | 'Approved' | 'Rejected'
  submittedAt: string
}

export interface FeedbackMessage {
  id: string
  from: string
  fromRole: 'student' | 'admin'
  to: string
  message: string
  sentAt: string
}

interface AppContextType {
  currentUser: string | null
  currentRole: 'student' | 'admin' | null
  login: (username: string, role: 'student' | 'admin') => void
  logout: () => void

  jobs: Job[]
  addJob: (job: Omit<Job, 'id' | 'createdAt'>) => void

  applications: Application[]
  applyForJob: (jobId: string, jobTitle: string) => void
  updateApplicationStatus: (id: string, status: 'Approved' | 'Rejected') => void

  workHours: WorkHour[]
  addWorkHours: (hours: Omit<WorkHour, 'id' | 'submittedAt' | 'status' | 'studentUsername'>) => void
  updateWorkHourStatus: (id: string, status: 'Approved' | 'Rejected') => void

  feedback: FeedbackMessage[]
  sendFeedback: (to: string, message: string) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

let idCounter = 100

function genId() {
  idCounter++
  return String(idCounter)
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<string | null>(null)
  const [currentRole, setCurrentRole] = useState<'student' | 'admin' | null>(null)
  const [jobs, setJobs] = useState<Job[]>(dummyJobs)
  const [applications, setApplications] = useState<Application[]>(dummyApplications)
  const [workHours, setWorkHours] = useState<WorkHour[]>(dummyWorkHours)
  const [feedback, setFeedbackList] = useState<FeedbackMessage[]>(dummyFeedback)

  const login = (username: string, role: 'student' | 'admin') => {
    setCurrentUser(username)
    setCurrentRole(role)
  }

  const logout = () => {
    setCurrentUser(null)
    setCurrentRole(null)
  }

  const addJob = (job: Omit<Job, 'id' | 'createdAt'>) => {
    const newJob: Job = {
      ...job,
      id: genId(),
      createdAt: new Date().toISOString(),
    }
    setJobs(prev => [...prev, newJob])
  }

  const applyForJob = (jobId: string, jobTitle: string) => {
    if (!currentUser) return
    const existing = applications.find(
      a => a.jobId === jobId && a.studentUsername === currentUser
    )
    if (existing) return
    const newApp: Application = {
      id: genId(),
      jobId,
      jobTitle,
      studentUsername: currentUser,
      status: 'Pending',
      appliedAt: new Date().toISOString(),
    }
    setApplications(prev => [...prev, newApp])
  }

  const updateApplicationStatus = (id: string, status: 'Approved' | 'Rejected') => {
    setApplications(prev =>
      prev.map(a => (a.id === id ? { ...a, status } : a))
    )
  }

  const addWorkHours = (hours: Omit<WorkHour, 'id' | 'submittedAt' | 'status' | 'studentUsername'>) => {
    if (!currentUser) return
    const newHour: WorkHour = {
      ...hours,
      id: genId(),
      studentUsername: currentUser,
      status: 'Pending',
      submittedAt: new Date().toISOString(),
    }
    setWorkHours(prev => [...prev, newHour])
  }

  const updateWorkHourStatus = (id: string, status: 'Approved' | 'Rejected') => {
    setWorkHours(prev =>
      prev.map(h => (h.id === id ? { ...h, status } : h))
    )
  }

  const sendFeedback = (to: string, message: string) => {
    if (!currentUser || !currentRole) return
    const newFeedback: FeedbackMessage = {
      id: genId(),
      from: currentUser,
      fromRole: currentRole,
      to,
      message,
      sentAt: new Date().toISOString(),
    }
    setFeedbackList(prev => [...prev, newFeedback])
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        login,
        logout,
        jobs,
        addJob,
        applications,
        applyForJob,
        updateApplicationStatus,
        workHours,
        addWorkHours,
        updateWorkHourStatus,
        feedback,
        sendFeedback,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
