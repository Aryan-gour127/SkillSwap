import React from 'react';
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
import { CreditsPage } from './pages/Credits/CreditsPage';
import { MessagesPage } from './pages/Messages/MessagesPage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { PassportPage } from './pages/SkillPassport/PassportPage';
import { CommunityListPage } from './pages/Community/CommunityListPage';
import { CommunityDetailPage } from './pages/Community/CommunityDetailPage';
import { ServicesListPage } from './pages/Services/ServicesListPage';
import { ServiceDetailPage } from './pages/Services/ServiceDetailPage';
import { CreateServicePage } from './pages/Services/CreateServicePage';
import { CollegeAdminPage } from './pages/College/CollegeAdminPage';
import { AdminDashboardPage } from './pages/Admin/AdminDashboardPage';
import { SettingsPage } from './pages/Settings/SettingsPage';
import { ErrorBoundary } from './components/common/ErrorBoundary';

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
            <Route path="*" element={<DashboardPage />} />
            </Routes>
          </ErrorBoundary>
        </AppLayout>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
