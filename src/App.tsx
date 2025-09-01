import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ContentAnalysisPage from './pages/ContentAnalysisPage';
import TechnicalAnalysisPage from './pages/TechnicalAnalysisPage';
import StructureAnalysisPage from './pages/StructureAnalysisPage';
import OffPageAnalysisPage from './pages/OffPageAnalysisPage';
import WebsiteBuilderPage from './pages/WebsiteBuilderPage';
import ContentGenerationPage from './pages/ContentGenerationPage';
import BlogGenerationPage from './pages/BlogGenerationPage';
import ImageGenerationPage from './pages/ImageGenerationPage';
import KeywordResearchPage from './pages/KeywordResearchPage';
import ComingSoonPage from './pages/ComingSoonPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/content-analysis" element={<ContentAnalysisPage />} />
          <Route path="/technical-analysis" element={<TechnicalAnalysisPage />} />
          <Route path="/structure-analysis" element={<StructureAnalysisPage />} />
          <Route path="/off-page-analysis" element={<OffPageAnalysisPage />} />
          <Route path="/website-builder" element={<WebsiteBuilderPage />} />
          <Route path="/content-generation" element={<ContentGenerationPage />} />
          <Route path="/blog-generation" element={<BlogGenerationPage />} />
          <Route path="/image-generation" element={<ImageGenerationPage />} />
          <Route path="/keyword-research" element={<KeywordResearchPage />} />
          <Route path="/coming-soon" element={<ComingSoonPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;