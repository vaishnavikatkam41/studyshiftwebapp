import { Routes, Route, Navigate } from 'react-router-dom'
import { useAppContext } from './context/AppContext'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import StudentLayout from './components/StudentLayout'
import AdminLayout from './components/AdminLayout'
import StudentDashboard from './pages/student/StudentDashboard'
import BrowseJobs from './pages/student/BrowseJobs'
import MyApplications from './pages/student/MyApplications'
import MyHours from './pages/student/MyHours'
import StudentFeedback from './pages/student/StudentFeedback'
import AdminDashboard from './pages/admin/AdminDashboard'
import PostJob from './pages/admin/PostJob'
import JobsList from './pages/admin/JobsList'
import ManageApplications from './pages/admin/ManageApplications'
import WorkHours from './pages/admin/WorkHours'
import ProvideFeedback from './pages/admin/ProvideFeedback'

function ProtectedRoute({ children, role }: { children: React.ReactNode; role: 'student' | 'admin' }) {
  const { currentUser, currentRole } = useAppContext()
  if (!currentUser) return <Navigate to="/login" replace />
  if (currentRole !== role) return <Navigate to={`/${currentRole}`} replace />
  return <>{children}</>
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Student Routes */}
      <Route
        path="/student"
        element={
          <ProtectedRoute role="student">
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentDashboard />} />
        <Route path="browse-jobs" element={<BrowseJobs />} />
        <Route path="my-applications" element={<MyApplications />} />
        <Route path="my-hours" element={<MyHours />} />
        <Route path="feedback" element={<StudentFeedback />} />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="post-job" element={<PostJob />} />
        <Route path="jobs-list" element={<JobsList />} />
        <Route path="manage-applications" element={<ManageApplications />} />
        <Route path="work-hours" element={<WorkHours />} />
        <Route path="feedback" element={<ProvideFeedback />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
