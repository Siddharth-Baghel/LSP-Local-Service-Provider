import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import { PublicLayout } from '../layouts/PublicLayout';
import { CustomerLayout } from '../layouts/CustomerLayout';
import { ProfessionalLayout } from '../layouts/ProfessionalLayout';
import { AuthLayout } from '../layouts/AuthLayout';

import { HomePage } from '../pages/public/HomePage';
import { ExplorePage } from '../pages/public/ExplorePage';
import { CategoriesPage } from '../pages/public/CategoriesPage';
import { ProfessionalProfilePage } from '../pages/public/ProfessionalProfilePage';
import { HowItWorksPage } from '../pages/public/HowItWorksPage';

import { LoginPage } from '../pages/auth/LoginPage';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { ForgotPasswordPage } from '../pages/auth/ForgotPasswordPage';

import { CustomerDashboard } from '../pages/customer/CustomerDashboard';
import { CustomerSavedPage } from '../pages/customer/CustomerSavedPage';
import { CustomerEnquiriesPage } from '../pages/customer/CustomerEnquiriesPage';
import { CustomerBookingsPage } from '../pages/customer/CustomerBookingsPage';
import { CustomerSettingsPage } from '../pages/customer/CustomerSettingsPage';

import { ProDashboard } from '../pages/professional/ProDashboard';
import { ProProfilePage } from '../pages/professional/ProProfilePage';
import { ProServicesPage } from '../pages/professional/ProServicesPage';
import { ProEnquiriesPage } from '../pages/professional/ProEnquiriesPage';
import { ProBookingsPage } from '../pages/professional/ProBookingsPage';
import { ProAvailabilityPage } from '../pages/professional/ProAvailabilityPage';
import { ProReviewsPage } from '../pages/professional/ProReviewsPage';
import { ProEarningsPage } from '../pages/professional/ProEarningsPage';
import { ProSettingsPage } from '../pages/professional/ProSettingsPage';

import { NotFoundPage } from '../pages/common/NotFoundPage';

function ProtectedRoute({ allowedRole, children }) {
  const { isAuthenticated, role } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  if (allowedRole && role !== allowedRole) {
    return (
      <Navigate
        to={role === 'professional' ? '/professional/dashboard' : '/customer/dashboard'}
        replace
      />
    );
  }
  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Public marketplace routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/professionals/:id" element={<ProfessionalProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Authentication routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      {/* Customer workspace */}
      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRole="customer">
            <CustomerLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/customer/dashboard" replace />} />
        <Route path="dashboard" element={<CustomerDashboard />} />
        <Route path="saved" element={<CustomerSavedPage />} />
        <Route path="enquiries" element={<CustomerEnquiriesPage />} />
        <Route path="bookings" element={<CustomerBookingsPage />} />
        <Route path="settings" element={<CustomerSettingsPage />} />
      </Route>

      {/* Professional studio workspace */}
      <Route
        path="/professional"
        element={
          <ProtectedRoute allowedRole="professional">
            <ProfessionalLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/professional/dashboard" replace />} />
        <Route path="dashboard" element={<ProDashboard />} />
        <Route path="profile" element={<ProProfilePage />} />
        <Route path="services" element={<ProServicesPage />} />
        <Route path="enquiries" element={<ProEnquiriesPage />} />
        <Route path="bookings" element={<ProBookingsPage />} />
        <Route path="availability" element={<ProAvailabilityPage />} />
        <Route path="reviews" element={<ProReviewsPage />} />
        <Route path="earnings" element={<ProEarningsPage />} />
        <Route path="settings" element={<ProSettingsPage />} />
      </Route>
    </Routes>
  );
}
