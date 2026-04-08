import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { ApiError, apiRequest } from '../lib/api'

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
  login: (username: string, password: string, role: 'student' | 'admin') => Promise<void>
  logout: () => void
  isLoading: boolean
  error: string | null

  jobs: Job[]
  addJob: (job: Omit<Job, 'id' | 'createdAt'>) => Promise<void>

  applications: Application[]
  applyForJob: (jobId: string) => Promise<void>
  updateApplicationStatus: (id: string, status: 'Approved' | 'Rejected') => Promise<void>

  workHours: WorkHour[]
  addWorkHours: (hours: Omit<WorkHour, 'id' | 'submittedAt' | 'status' | 'studentUsername'>) => Promise<void>
  updateWorkHourStatus: (id: string, status: 'Approved' | 'Rejected') => Promise<void>

  feedback: FeedbackMessage[]
  sendFeedback: (to: string, message: string) => Promise<void>
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const STORAGE_KEY = 'studyshift-session'

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return null
    try {
      return JSON.parse(saved).currentUser ?? null
    } catch {
      return null
    }
  })
  const [currentRole, setCurrentRole] = useState<'student' | 'admin' | null>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return null
    try {
      return JSON.parse(saved).currentRole ?? null
    } catch {
      return null
    }
  })
  const [jobs, setJobs] = useState<Job[]>([])
  const [applications, setApplications] = useState<Application[]>([])
  const [workHours, setWorkHours] = useState<WorkHour[]>([])
  const [feedback, setFeedbackList] = useState<FeedbackMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (currentUser && currentRole) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ currentUser, currentRole }))
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [currentRole, currentUser])

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const [jobData, applicationData, workHourData, feedbackData] = await Promise.all([
          apiRequest<Job[]>('/jobs'),
          apiRequest<Application[]>(
            currentRole === 'student' && currentUser
              ? `/applications?studentUsername=${encodeURIComponent(currentUser)}`
              : '/applications'
          ),
          apiRequest<WorkHour[]>(
            currentRole === 'student' && currentUser
              ? `/work-hours?studentUsername=${encodeURIComponent(currentUser)}`
              : '/work-hours'
          ),
          apiRequest<FeedbackMessage[]>(
            currentUser && currentRole
              ? `/feedback?username=${encodeURIComponent(currentUser)}&role=${encodeURIComponent(currentRole)}`
              : '/feedback'
          ),
        ])

        setJobs(jobData)
        setApplications(applicationData)
        setWorkHours(workHourData)
        setFeedbackList(feedbackData)
      } catch (err) {
        setError(err instanceof ApiError ? err.message : 'Unable to load data')
      } finally {
        setIsLoading(false)
      }
    }

    loadData()
  }, [currentRole, currentUser])

  const login = async (username: string, password: string, role: 'student' | 'admin') => {
    setError(null)
    const response = await apiRequest<{ username: string; role: 'student' | 'admin' }>('/auth/login', {
      method: 'POST',
      body: { username, password, role },
    })
    setCurrentUser(response.username)
    setCurrentRole(response.role)
  }

  const logout = () => {
    setCurrentUser(null)
    setCurrentRole(null)
    setApplications([])
    setWorkHours([])
    setFeedbackList([])
  }

  const addJob = async (job: Omit<Job, 'id' | 'createdAt'>) => {
    const createdJob = await apiRequest<Job>('/jobs', {
      method: 'POST',
      body: job,
    })
    setJobs(prev => [createdJob, ...prev])
  }

  const applyForJob = async (jobId: string) => {
    if (!currentUser) return
    const newApplication = await apiRequest<Application>('/applications', {
      method: 'POST',
      body: { jobId, studentUsername: currentUser },
    })
    setApplications(prev => [newApplication, ...prev])
  }

  const updateApplicationStatus = async (id: string, status: 'Approved' | 'Rejected') => {
    const updatedApplication = await apiRequest<Application>(`/applications/${id}/status`, {
      method: 'PATCH',
      body: { status },
    })
    setApplications(prev => prev.map(a => (a.id === id ? updatedApplication : a)))
  }

  const addWorkHours = async (hours: Omit<WorkHour, 'id' | 'submittedAt' | 'status' | 'studentUsername'>) => {
    if (!currentUser) return
    const newHour = await apiRequest<WorkHour>('/work-hours', {
      method: 'POST',
      body: {
        ...hours,
        studentUsername: currentUser,
      },
    })
    setWorkHours(prev => [newHour, ...prev])
  }

  const updateWorkHourStatus = async (id: string, status: 'Approved' | 'Rejected') => {
    const updatedHour = await apiRequest<WorkHour>(`/work-hours/${id}/status`, {
      method: 'PATCH',
      body: { status },
    })
    setWorkHours(prev => prev.map(h => (h.id === id ? updatedHour : h)))
  }

  const sendFeedback = async (to: string, message: string) => {
    if (!currentUser || !currentRole) return
    const newFeedback = await apiRequest<FeedbackMessage>('/feedback', {
      method: 'POST',
      body: {
        from: currentUser,
        fromRole: currentRole,
        to,
        message,
      },
    })
    setFeedbackList(prev => [...prev, newFeedback])
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        currentRole,
        login,
        logout,
        isLoading,
        error,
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
