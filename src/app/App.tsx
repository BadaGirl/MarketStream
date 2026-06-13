import { BrowserRouter, Routes, Route } from 'react-router';
import { UserProvider } from './context/UserContext';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { LoginScreen } from './components/LoginScreen';
import { RegisterScreen } from './components/RegisterScreen';
import { BusinessRegisterScreen } from './components/BusinessRegisterScreen';
import { HomeScreen } from './components/HomeScreen';
import { SearchScreen } from './components/SearchScreen';
import { BusinessProfileScreen } from './components/BusinessProfileScreen';
import { OrdersPage } from './components/OrdersPage';
import { ProfilePage } from './components/ProfilePage';
import { BusinessDashboard } from './components/BusinessDashboard';
import { ProductsServicesScreen } from './components/ProductsServicesScreen';
import { OrdersScreen } from './components/OrdersScreen';
import { CreatePromotionScreen } from './components/CreatePromotionScreen';
import { EnquiriesScreen } from './components/EnquiriesScreen';
import { ReviewsScreen } from './components/ReviewsScreen';
import { AddProductServiceScreen } from './components/AddProductServiceScreen';
import { LeaveReviewScreen } from './components/LeaveReviewScreen';
import { NotificationsScreen } from './components/NotificationsScreen';
import { PrivacySecurityScreen } from './components/PrivacySecurityScreen';
import { HelpScreen } from './components/HelpScreen';
import { RegisterSelectScreen } from './components/RegisterSelectScreen';

export default function App() {
  return (
    /* MARKER-MAKE-KIT-INVOKED */
    <UserProvider>
      <BrowserRouter>
        <div className="size-full bg-gray-100 flex items-center justify-center">
          <div className="w-full max-w-md h-full bg-white shadow-2xl overflow-hidden relative">
            <Routes>
              <Route path="/" element={<SplashScreen />} />
              <Route path="/onboarding" element={<OnboardingScreen />} />
              <Route path="/login" element={<LoginScreen />} />
              <Route path="/register-select" element={<RegisterSelectScreen />} />
              <Route path="/register" element={<RegisterScreen />} />
              <Route path="/register-business" element={<BusinessRegisterScreen />} />
              <Route path="/home" element={<HomeScreen />} />
              <Route path="/search" element={<SearchScreen />} />
              <Route path="/enquiries" element={<OrdersPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/business/:id" element={<BusinessProfileScreen />} />
              <Route path="/business-dashboard" element={<BusinessDashboard />} />
              <Route path="/business-enquiries" element={<EnquiriesScreen />} />
              <Route path="/business-products" element={<ProductsServicesScreen />} />
              <Route path="/business-reviews" element={<ReviewsScreen />} />
              <Route path="/business-orders" element={<OrdersScreen />} />
              <Route path="/business-promotion" element={<CreatePromotionScreen />} />
              <Route path="/business-add-item" element={<AddProductServiceScreen />} />
              <Route path="/leave-review" element={<LeaveReviewScreen />} />
              <Route path="/notifications" element={<NotificationsScreen />} />
              <Route path="/privacy-security" element={<PrivacySecurityScreen />} />
              <Route path="/help" element={<HelpScreen />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}
