import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import DocumentTitle from './components/DocumentTitle';
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Auth/LoginPage';
import AppShell from './layouts/AppShell';
import DashboardPage from './pages/App/DashboardPage';
import ModulesPage from './pages/App/ModulesPage';
import ProfilePage from './pages/App/ProfilePage';
import ProfileOverviewPage from './pages/App/ProfileOverviewPage';
import ProtectedRoute from './components/ProtectedRoute';

// ECD
import EcdChildrenPage from './modules/ecd/pages/ChildrenPage';
import EcdParentsPage from './modules/ecd/pages/ParentsPage';
import EcdGrowthPage from './modules/ecd/pages/GrowthPage';
import EcdAttendancePage from './modules/ecd/pages/AttendancePage';
import EcdHealthPage from './modules/ecd/pages/HealthPage';
import EcdStaffPage from './modules/ecd/pages/StaffPage';
import EcdReportsPage from './modules/ecd/pages/ReportsPage';

// Day Care
import DaycareAdmissionsPage from './modules/daycare/pages/AdmissionsPage';
import DaycareAttendancePage from './modules/daycare/pages/AttendancePage';
import DaycareActivitiesPage from './modules/daycare/pages/ActivitiesPage';
import DaycareMealsPage from './modules/daycare/pages/MealsPage';
import DaycarePaymentsPage from './modules/daycare/pages/PaymentsPage';
import DaycareMessagesPage from './modules/daycare/pages/MessagesPage';

export default function App() {
  return (
    <BrowserRouter>
      <DocumentTitle />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="modules" element={<ModulesPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/overview" element={<ProfileOverviewPage />} />
          <Route path="ecd/children" element={<EcdChildrenPage />} />
          <Route path="ecd/parents" element={<EcdParentsPage />} />
          <Route path="ecd/growth" element={<EcdGrowthPage />} />
          <Route path="ecd/attendance" element={<EcdAttendancePage />} />
          <Route path="ecd/health" element={<EcdHealthPage />} />
          <Route path="ecd/staff" element={<EcdStaffPage />} />
          <Route path="ecd/reports" element={<EcdReportsPage />} />
          <Route path="daycare/admissions" element={<DaycareAdmissionsPage />} />
          <Route path="daycare/attendance" element={<DaycareAttendancePage />} />
          <Route path="daycare/activities" element={<DaycareActivitiesPage />} />
          <Route path="daycare/meals" element={<DaycareMealsPage />} />
          <Route path="daycare/payments" element={<DaycarePaymentsPage />} />
          <Route path="daycare/messages" element={<DaycareMessagesPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
