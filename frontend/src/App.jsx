import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Timeline from './pages/Timeline';
import VoterGuide from './pages/VoterGuide';
import Chat from './pages/Chat';
import Quiz from './pages/Quiz';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0F0F0F] text-white flex flex-col">
        <Navbar />
        <div className="w-full flex-1">
          <main className="max-w-3xl mx-auto px-6 py-8 block">
            <Routes>
              <Route path="/" element={<Timeline />} />
              <Route path="/guide" element={<VoterGuide />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/quiz" element={<Quiz />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
