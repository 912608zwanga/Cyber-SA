import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import Tutorials from './components/Tutorials';
import ThreatMap from './components/ThreatMap';
import Alerts from './components/Alerts';
import Resources from './components/Resources';
import Profile from './components/Profile';
import Search from './components/Search';
import Quiz from './components/Quiz';
import Notifications from './components/Notifications';
import ProgressTracking from './components/ProgressTracking';
import LoginPage from './components/LoginPage';
import AIChatbot from './components/AIChatbot';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route index element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/app" element={<LayoutWithOutlet />}>
          <Route index element={<Home />} />
          <Route path="tutorials" element={<Tutorials />} />
          <Route path="threat-map" element={<ThreatMap />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="resources" element={<Resources />} />
          <Route path="profile" element={<Profile />} />
          <Route path="search" element={<Search />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="progress" element={<ProgressTracking />} />
        </Route>
        <Route path="*" element={<Navigate to="/app" />} />
      </Routes>
      <AIChatbot />
    </Router>
  );
}

function LayoutWithOutlet() {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
}
