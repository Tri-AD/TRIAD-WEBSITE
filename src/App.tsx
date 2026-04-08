/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Header from './components/Header';
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import HireUs from './pages/HireUs';
import About from './pages/About';
import JoinUs from './pages/JoinUs';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} className="h-full">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/hire-us" element={<HireUs />} />
          <Route path="/about" element={<About />} />
          <Route path="/join-us" element={<JoinUs />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white flex flex-col overflow-x-hidden">
        <Header />
        <div className="flex-1 relative">
          <AnimatedRoutes />
        </div>
      </div>
    </Router>
  );
}
