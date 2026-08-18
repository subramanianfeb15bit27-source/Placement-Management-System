import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import PublicRoute from './components/PublicRoute';
import ProtectedRoute from './components/ProtectedRoute';
import { ROLES } from './utils/constants';

// Public & Auth Pages
import LandingPage from './pages/LandingPage';
import StudentLogin from './pages/StudentLogin';
import StudentRegister from './pages/StudentRegister';
import AdminLogin from './pages/AdminLogin';
import NotFound from './pages/NotFound';

// Student Module Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentProfile from './pages/student/StudentProfile';
import EditProfile from './pages/student/EditProfile';
import CompaniesPage from './pages/student/CompaniesPage';
import CompanyDetails from './pages/student/CompanyDetails';
import JobsPage from './pages/student/JobsPage';
import JobDetails from './pages/student/JobDetails';
import ApplicationsPage from './pages/student/ApplicationsPage';
import InterviewSchedule from './pages/student/InterviewSchedule';
import NotificationsPage from './pages/student/NotificationsPage';

// Admin Module Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCompanies from './pages/admin/ManageCompanies';
import CompanyForm from './pages/admin/CompanyForm';
import ManageJobs from './pages/admin/ManageJobs';
import JobForm from './pages/admin/JobForm';
import ManageStudents from './pages/admin/ManageStudents';
import StudentDetails from './pages/admin/StudentDetails';
import InterviewManagement from './pages/admin/InterviewManagement';
import ManageNotifications from './pages/admin/ManageNotifications';

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            {/* ==========================================
                PUBLIC & AUTHENTICATION ROUTES
            ========================================== */}
            <Route index element={<LandingPage />} />
            <Route
              path="student-login"
              element={
                <PublicRoute>
                  <StudentLogin />
                </PublicRoute>
              }
            />
            <Route
              path="student-register"
              element={
                <PublicRoute>
                  <StudentRegister />
                </PublicRoute>
              }
            />
            <Route
              path="admin-login"
              element={
                <PublicRoute>
                  <AdminLogin />
                </PublicRoute>
              }
            />

            {/* ==========================================
                SHARED PROTECTED ROUTES (Student & Admin)
            ========================================== */}
            <Route
              path="companies"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.ADMIN]}>
                  <CompaniesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="companies/:id"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.ADMIN]}>
                  <CompanyDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="jobs"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.ADMIN]}>
                  <JobsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="jobs/:id"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.ADMIN]}>
                  <JobDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="notifications"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT, ROLES.ADMIN]}>
                  <NotificationsPage />
                </ProtectedRoute>
              }
            />

            {/* ==========================================
                STUDENT ONLY PROTECTED ROUTES
            ========================================== */}
            <Route
              path="student-dashboard"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="profile"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <StudentProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="profile/edit"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <EditProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="my-applications"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <ApplicationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="my-interviews"
              element={
                <ProtectedRoute allowedRoles={[ROLES.STUDENT]}>
                  <InterviewSchedule />
                </ProtectedRoute>
              }
            />

            {/* ==========================================
                ADMIN ONLY PROTECTED ROUTES
            ========================================== */}
            <Route
              path="admin-dashboard"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/companies"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <ManageCompanies />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/companies/new"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <CompanyForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/companies/edit/:id"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <CompanyForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/jobs"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <ManageJobs />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/jobs/new"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <JobForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/jobs/edit/:id"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <JobForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/students"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <ManageStudents />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/students/:id"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <StudentDetails />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/interviews"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <InterviewManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="admin/notifications"
              element={
                <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
                  <ManageNotifications />
                </ProtectedRoute>
              }
            />

            {/* ==========================================
                FALLBACK 404 ROUTE
            ========================================== */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;