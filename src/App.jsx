import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { initializeAuth } from './store/authSlice';
import './App.css';
import LoginPage from './pages/login';
import Dashboard from './pages/dashboard';
import Layout from './components/Layout';
import Settings from './pages/settings';
import Profile from './pages/profile';
import Users from './pages/users';

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    const defaultUser = {
      nom: "Funk",
      age: "4",
      admin: false,
      MotDePasse: "e2EpziAy5RIpJgP",
      pseudo: "Kaci_Reilly73",
      prenom: "Rose",
      couleur: "maroon",
      Devise: "kr",
      Pays: "Spain",
      avatar: "https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/831.jpg",
      photo: "https://loremflickr.com/640/480/people",
      email: "Wade34@yahoo.com",
      id: "8",
    };
    dispatch(initializeAuth(defaultUser));
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<LoginPage />} />
        {/* Protected routes */}
        {isAuthenticated && (
          <Route element={<Layout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        )}
        {/* Fallback redirect */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
