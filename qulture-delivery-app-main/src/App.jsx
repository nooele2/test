import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ToastProvider } from './context/ToastContext';
import { BranchProvider } from './context/BranchContext';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import Orders from './pages/Orders';
import Cart from './pages/Cart';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import DietaryPreference from './pages/DietaryPreference';
import Chat from './pages/Chat';
import More from './pages/More';
import OrderDetails from './pages/OrderDetails';
import OrderTracking from './pages/OrderTracking';
import MenuItemDetail from './pages/MenuItemDetail';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import VerifyEmail from './pages/VerifyEmail';
import Account from './pages/Account';
import Address from './pages/Address';
import Language from './pages/Language';
import Rewards from './pages/Rewards';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import FAQ from './pages/FAQ';
import Favorites from './pages/Favorites';

/**
 * Renders the signed-in Home page or the guest Landing page
 * based on the user's authentication state.
 */
function HomePage() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null; // AuthContext still resolving

  return isAuthenticated ? <Home /> : <Landing />;
}

function App() {
  return (
    <AuthProvider>
      <BranchProvider>
        <CartProvider>
          <FavoritesProvider>
            <ToastProvider>
            <BrowserRouter>
      <Routes>
        {/* Pages without bottom nav */}
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />
        <Route path="/address" element={<Address />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/dietary" element={<DietaryPreference />} />
        <Route path="/language" element={<Language />} />
        <Route path="/rewards" element={<Rewards />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/orders/:id" element={<OrderDetails />} />
        <Route path="/orders/:id/tracking" element={<OrderTracking />} />
        <Route path="/menu/:id" element={<MenuItemDetail />} />

        {/* Pages with bottom nav */}
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/more" element={<More />} />
        </Route>
      </Routes>
            </BrowserRouter>
          </ToastProvider>
        </FavoritesProvider>
        </CartProvider>
      </BranchProvider>
    </AuthProvider>
  );
}

export default App;
