import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import PlanTrip from './pages/PlanTrip';
import DestinationDetails from './pages/DestinationDetails';
import './App.css'; // Let's keep a minimal one if needed, or import standard CSS

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plan-trip" element={<PlanTrip />} />
            <Route path="/destination/:id" element={<DestinationDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
