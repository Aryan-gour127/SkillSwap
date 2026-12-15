import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';

// Layout & Global Components
import { Navbar } from './components/navigation/Navbar';
import { MobileNav } from './components/navigation/MobileNav';
import { Footer } from './components/navigation/Footer';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { AIAssistantModal } from './components/ai/AIAssistantModal';
import { Toast } from './components/common/FeedbackComponents';

// Pages
import { LandingPage } from './pages/Landing/LandingPage';
import { LoginPage } from './pages/Auth/LoginPage';
import { RegisterPage } from './pages/Auth/RegisterPage';
import { ForgotPasswordPage } from './pages/Auth/ForgotPasswordPage';
import { OnboardingPage } from './pages/Auth/OnboardingPage';

import { DashboardPage } from './pages/Dashboard/DashboardPage';
import { DiscoverPage } from './pages/Discover/DiscoverPage';
import { MatchesPage } from './pages/Matches/MatchesPage';
import { ExchangeListPage } from './pages/Exchanges/ExchangeListPage';
import { ExchangeDetailPage } from './pages/Exchanges/ExchangeDetailPage';
import { MessagesPage } from './pages/Messages/MessagesPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { CommunityListPage } from './pages/Community/CommunityListPage';
import { ServicesListPage } from './pages/Services/ServicesListPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { ErrorBoundary } from './components/common/ErrorBoundary';

const CommunityDetailPage = lazy(() => import('./pages/Community/CommunityDetailPage').then(m => ({ default: m.CommunityDetailPage })));
const ServiceDetailPage = lazy(() => import('./pages/Services/ServiceDetailPage').then(m => ({ default: m.ServiceDetailPage })));
const CreateServicePage = lazy(() => import('./pages/Services/CreateServicePage').then(m => ({ default: m.CreateServicePage })));
const CreditsPage = lazy(() => import('./pages/Credits/CreditsPage').then(m => ({ default: m.CreditsPage })));
const PassportPage = lazy(() => import('./pages/SkillPassport/PassportPage').then(m => ({ default: m.PassportPage })));
const CollegeAdminPage = lazy(() => import('./pages/College/CollegeAdminPage').then(m => ({ default: m.CollegeAdminPage })));
const AdminDashboardPage = lazy(() => import('./pages/Admin/AdminDashboardPage').then(m => ({ default: m.AdminDashboardPage })));
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

function RouteLoadingFallback() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center font-mono text-xs text-charcoal-700">
      <div className="inline-block px-4 py-2 bg-white border-2 border-charcoal-900 shadow-editorial-sm font-bold">
        Loading workspace view...
      </div>
    </div>
  );
}

function AppLayout({ children }) {
  const location = useLocation();
  const { activeToast, dismissToast } = useApp();

  const isPublicAuthPage = ['/', '/login', '/register', '/forgot-password', '/onboarding'].includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-cream-100 font-sans text-charcoal-900 selection:bg-coral-500 selection:text-white">
      {!isPublicAuthPage && <Navbar />}

      <main className="flex-1 pb-16 lg:pb-0">
        {children}
      </main>

      {!isPublicAuthPage && <Footer />}
      {!isPublicAuthPage && <MobileNav />}

      {/* Global Modals & Widgets */}
      <GlobalSearchModal />
      <AIAssistantModal />
      <Toast toast={activeToast} onClose={dismissToast} />
    </div>
  );
}

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout>
          <ErrorBoundary>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
            {/* Public / Auth */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />

            {/* Core Application */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="/matches" element={<MatchesPage />} />
            <Route path="/exchanges" element={<ExchangeListPage />} />
            <Route path="/exchange/:id" element={<ExchangeDetailPage />} />
            <Route path="/credits" element={<CreditsPage />} />
            <Route path="/messages" element={<MessagesPage />} />
            <Route path="/profile/:username" element={<ProfilePage />} />
            <Route path="/passport" element={<PassportPage />} />
            <Route path="/community" element={<CommunityListPage />} />
            <Route path="/community/:id" element={<CommunityDetailPage />} />
            <Route path="/services" element={<ServicesListPage />} />
            <Route path="/services/:id" element={<ServiceDetailPage />} />
            <Route path="/services/create" element={<CreateServicePage />} />
            <Route path="/college" element={<CollegeAdminPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/settings" element={<SettingsPage />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </AppLayout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
