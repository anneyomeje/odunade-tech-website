import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import PublicLayout from './layouts/PublicLayout';
import AuthLayout from './layouts/AuthLayout';
import Landing from './components/Landing/Landing';
import Login from './components/Login/Login';
import Signup from './components/Signup/Signup';
import Profile from './components/Profile/Profile';
import Wallet from './components/Wallet/Wallet';
import Subscription from './components/Subscription';
import Loan from './components/Loan';
import Chat from './components/Chat';
import Explore from './components/Explore/Explore';
import ProtectedRoute from "./routes/ProtectedRoutes";
import './App.css';
import ScrollToTop from './routes/ScrollToTop';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './components/DashboardPage/DashboardPage';
import LevelsPage from "./components/Levels/LevelsPage";

function App() {
  return (
    <UserProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Routes>
            {/* PUBLIC PAGES */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Landing />} />
              <Route path="/explore" element={<Explore />} />
            </Route>

            {/* AUTH PAGES */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Route>

            {/* PROTECTED APP ROUTES */}
            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route index path="/dashboard" element={<DashboardPage />} />
                <Route path="/dashboard/levels" element={<LevelsPage />} />
                <Route path="/dashboard/profile" element={<Profile />} />
                <Route path="/dashboard/wallet" element={<Wallet />} />
                <Route path="/dashboard/subscription" element={<Subscription />} />
                <Route path="/dashboard/loan" element={<Loan />} />
                <Route path="/dashboard/chat" element={<Chat />} />
              </Route>
            </Route>

          </Routes>
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;
