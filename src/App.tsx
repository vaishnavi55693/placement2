import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DashboardLayout } from './layouts';
import {
  LandingPage,
  DashboardPage,
  PracticePage,
  AssessmentsPage,
  ResourcesPage,
  ProfilePage,
} from './pages';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="practice" element={<PracticePage />} />
          <Route path="assessments" element={<AssessmentsPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
