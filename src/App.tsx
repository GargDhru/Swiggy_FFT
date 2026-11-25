import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthModal } from './components/auth/AuthModal';
import { ToastContainer } from './components/ui/Toast';
import { AppProvider } from './context/AppContext';
import { BusinessDashboard } from './pages/BusinessDashboard';
import { CampusPickup } from './pages/CampusPickup';
import { ExploreFood } from './pages/ExploreFood';
import { FoodBuddy } from './pages/FoodBuddy';
import { GroupOrderDetails } from './pages/GroupOrderDetails';
import { GroupOrders } from './pages/GroupOrders';
import { LandingPage } from './pages/LandingPage';
import { OrderTracking } from './pages/OrderTracking';
import { Profile } from './pages/Profile';
import { Rewards } from './pages/Rewards';
import { StudentDashboard } from './pages/StudentDashboard';
import { StudentDeals } from './pages/StudentDeals';

const queryClient = new QueryClient();

export function App() {
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'signin' | 'signup';
  }>({ open: false, mode: 'signin' });

  const openAuth = (mode: 'signin' | 'signup' = 'signin') => {
    setAuthModal({ open: true, mode });
  };

  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage onOpenAuth={openAuth} />} />
              <Route
                path="/dashboard"
                element={<StudentDashboard onOpenAuth={openAuth} />}
              />
              <Route path="/explore" element={<ExploreFood onOpenAuth={openAuth} />} />
              <Route path="/groups" element={<GroupOrders onOpenAuth={openAuth} />} />
              <Route
                path="/groups/:groupId"
                element={<GroupOrderDetails onOpenAuth={openAuth} />}
              />
              <Route path="/pickup" element={<CampusPickup onOpenAuth={openAuth} />} />
              <Route path="/deals" element={<StudentDeals onOpenAuth={openAuth} />} />
              <Route path="/rewards" element={<Rewards onOpenAuth={openAuth} />} />
              <Route path="/food-buddy" element={<FoodBuddy onOpenAuth={openAuth} />} />
              <Route path="/tracking" element={<OrderTracking onOpenAuth={openAuth} />} />
              <Route
                path="/business"
                element={<BusinessDashboard onOpenAuth={openAuth} />}
              />
              <Route path="/profile" element={<Profile onOpenAuth={openAuth} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <AuthModal
              isOpen={authModal.open}
              initialMode={authModal.mode}
              onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
            />
            <ToastContainer />
          </BrowserRouter>
        </AppProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}

export default App;
