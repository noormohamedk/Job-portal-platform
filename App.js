import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/home';
import ApplyForm from './pages/ApplyForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply/:jobId" element={<ApplyForm />} />
      </Routes>
    </Router>
  );
}

export default App;
