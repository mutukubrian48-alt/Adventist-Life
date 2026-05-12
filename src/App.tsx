import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Hymnals from './pages/Hymnals';
import Bible from './pages/Bible';
import Documents from './pages/Documents';
import Members from './pages/Members';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/hymnals" element={<Hymnals />} />
          <Route path="/bible" element={<Bible />} />
          <Route path="/documents" element={<Documents />} />
          <Route path="/members" element={<Members />} />
        </Routes>
      </Layout>
    </Router>
  );
}
