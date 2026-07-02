import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import DashboardLayout from '../layouts/DashboardLayout.jsx';
import AuthLayout from '../layouts/AuthLayout.jsx';

const Dashboard = lazy(() => import('../pages/Dashboard.jsx'));
const MachineList = lazy(() => import('../pages/MachineList.jsx'));
const MachineDetails = lazy(() => import('../pages/MachineDetails.jsx'));
const LiveMonitoring = lazy(() => import('../pages/LiveMonitoring.jsx'));
const DigitalTwin = lazy(() => import('../pages/DigitalTwin.jsx'));
const PredictiveAnalytics = lazy(() => import('../pages/PredictiveAnalytics.jsx'));
const AlertsCenter = lazy(() => import('../pages/AlertsCenter.jsx'));
const MaintenanceCenter = lazy(() => import('../pages/MaintenanceCenter.jsx'));
const Copilot = lazy(() => import('../pages/Copilot.jsx'));
const Reports = lazy(() => import('../pages/Reports.jsx'));
const Settings = lazy(() => import('../pages/Settings.jsx'));
const Login = lazy(() => import('../pages/auth/Login.jsx'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword.jsx'));
const NotFound = lazy(() => import('../pages/errors/NotFound.jsx'));
const ServerError = lazy(() => import('../pages/errors/ServerError.jsx'));

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/machines" element={<MachineList />} />
          <Route path="/machines/:id" element={<MachineDetails />} />
          <Route path="/live-monitoring" element={<LiveMonitoring />} />
          <Route path="/digital-twin" element={<DigitalTwin />} />
          <Route path="/analytics" element={<PredictiveAnalytics />} />
          <Route path="/alerts" element={<AlertsCenter />} />
          <Route path="/maintenance" element={<MaintenanceCenter />} />
          <Route path="/copilot" element={<Copilot />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/500" element={<ServerError />} />
        </Route>
      </Route>
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}
