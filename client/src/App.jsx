import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './components/theme-provider';
import { Toaster } from './components/ui/toaster';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './components/MainLayout';
import CreateReport from './pages/CreateReport';
import MyReports from './pages/MyReports';
import StaffDashboard from './pages/StaffDashboard';
import Settings from './pages/Settings';
import HelpCenter from './pages/HelpCenter';

import LandingPage from './pages/LandingPage';

// Root Redirect Component - Now DashboardRedirect
const DashboardRedirect = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  // Students and Lecturers go to My Reports, only FacilitiesStaff goes to Staff Dashboard
  if (user.role === 'Student' || user.role === 'Lecturer') return <Navigate to="/my-reports" replace />;
  return <Navigate to="/staff-dashboard" replace />;
};

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <Router>
        <AuthProvider>
          <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route element={<MainLayout />}>
                <Route element={<ProtectedRoute />}>
                  {/* Students don't have a dashboard, they go to my-reports */}
                  <Route path="/create-report" element={<CreateReport />} />
                  <Route path="/my-reports" element={<MyReports />} />
                </Route>

                <Route element={<ProtectedRoute roles={['FacilitiesStaff']} />}>
                  {/* Only FacilitiesStaff has access to Staff Dashboard */}
                  <Route path="/staff-dashboard" element={<StaffDashboard />} />
                </Route>

                {/* Common Protected Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/help-center" element={<HelpCenter />} />
                </Route>
              </Route>

              {/* Redirect /dashboard to appropriate dashboard */}
              <Route path="/dashboard" element={<DashboardRedirect />} />
            </Routes>
            <Toaster />
          </div>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
