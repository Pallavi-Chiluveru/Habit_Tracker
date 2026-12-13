import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import Workspace from './layouts/Workspace.jsx';
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const AuthPage = lazy(() => import('./pages/AuthPage.jsx'));
const DataPage = lazy(() => import('./pages/DataPage.jsx'));
const HabitsPage = lazy(() => import('./pages/HabitsPage.jsx'));
const PlannerPage = lazy(() => import('./pages/PlannerPage.jsx'));
const GoalsPage = lazy(() => import('./pages/GoalsPage.jsx'));
const CalendarPage = lazy(() => import('./pages/CalendarPage.jsx'));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx'));
const TrackersPage = lazy(() => import('./pages/TrackersPage.jsx'));
const StudyPage = lazy(() => import('./pages/StudyPage.jsx'));

import { useOutletContext } from 'react-router-dom';

function HabitRoute() { const { user } = useOutletContext(); return <HabitsPage user={user}/>; }

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="loading-screen" role="status">Loading HabitFlow…</div>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/register" element={<AuthPage mode="register" />} />
          <Route path="/forgot-password" element={<AuthPage mode="login" />} />
          <Route element={<MainLayout />}>
            <Route path="/design-system" element={<HomePage />} />
          </Route>
          <Route element={<Workspace />}>
            <Route path="/dashboard" element={<DataPage kind="dashboard" />} />
            <Route path="/habits" element={<HabitRoute />} />
            <Route path="/planner" element={<PlannerPage />} />
            <Route path="/goals" element={<GoalsPage />} />
            <Route path="/study" element={<StudyPage />} />
            <Route path="/custom-trackers" element={<TrackersPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<DataPage kind="settings" />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
