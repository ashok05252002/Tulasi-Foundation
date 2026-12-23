import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProjectsListPage from './pages/ProjectsListPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import PartnershipPage from './pages/PartnershipPage';
import ContactPage from './pages/ContactPage';
import ScrollToTop from './components/ScrollToTop';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsListPage />} />
        <Route path="/project/:projectId" element={<ProjectDetailPage />} />
        <Route path="/partnership" element={<PartnershipPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      {/* Unified floating action dock (WhatsApp & Help Desk Chatbot) */}
      <FloatingActions />
    </>
  );
}

export default App;
