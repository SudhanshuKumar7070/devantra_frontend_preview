import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import TopNavBar from "./components/TopNavBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CaseStudies from "./pages/CaseStudies";
import ScheduleCall from "./pages/ScheduleCall";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-surface text-on-surface font-body selection:bg-primary-fixed selection:text-white">
        <TopNavBar />
        <main className="pt-24 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/inquire" element={<ScheduleCall />} />
            <Route path="/studio" element={<Portfolio />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
