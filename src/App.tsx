// src/App.tsx (Update bagian Routes)
import { HashRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import DashboardPage from "./pages/dashboard/DashboardPage";
import AcademyPage from "./pages/academy/AcademyPage";
import ContainerDetail from "./pages/academy/ContainerDetail";
import ErrorBoundary from "./components/ui/ErrorBoundary";
import StatsPage from "./pages/stats/StatsPage";
import CareerPage from "./pages/career/CareerPage";
import SettingsPage from "./pages/settings/SettingsPage";
import LearningPage from "./pages/learning/LearningPage";



function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<DashboardPage />} />
          
          <Route path="/academy" element={
            <ErrorBoundary>
              <AcademyPage />
            </ErrorBoundary>
          } />

          {/* 2. Tambahkan Route Dynamic untuk Detail Semester */}
          <Route path="/academy/:id" element={
            <ErrorBoundary>
              <ContainerDetail />
            </ErrorBoundary>
          } />

          <Route path="/stats" element={
  <ErrorBoundary>
    <StatsPage />
  </ErrorBoundary>
} />

<Route path="/career" element={
  <ErrorBoundary>
    <CareerPage />
  </ErrorBoundary>
} />

<Route path="/settings" element={
  <ErrorBoundary>
    <SettingsPage />
  </ErrorBoundary>
} />

<Route path="/learning" element={
  <ErrorBoundary>
    <LearningPage />
  </ErrorBoundary>
} />
          
          <Route path="/learning" element={<div className="p-10">Halaman Belajar (Coming Soon)</div>} />
          <Route path="/career" element={<div className="p-10">Halaman Karir (Coming Soon)</div>} />
          <Route path="/stats" element={<div className="p-10">Halaman Statistik (Coming Soon)</div>} />
          <Route path="/settings" element={<div className="p-10">Pengaturan (Coming Soon)</div>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;