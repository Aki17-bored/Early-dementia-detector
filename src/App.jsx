import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ResultPage from './pages/ResultPage';
import TestBatteryPage from './pages/TestBatteryPage';
import { TestProvider } from './context/TestContext';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-off-white font-sans text-gray-900">
        <Navbar />
        <main>
          <TestProvider>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/results" element={<ResultPage />} />
              <Route path="/test" element={<TestBatteryPage />} />
              <Route path="/education" element={<div className="p-10 text-center text-xl">Education Component (Coming Soon)</div>} />
            </Routes>
          </TestProvider>
        </main>

        <footer className="bg-white border-t border-gray-200 mt-auto py-8">
          <div className="max-w-7xl mx-auto px-4 text-center text-gray-500">
            <p>&copy; 2026 NeuroScreen. Student Research Project.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
