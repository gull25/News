import React from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  const pageSize = 6; // number of articles per page
  const apiKey = "a7cde728aba242a88078f99792d4c945"; // your API key

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<News key="general" pageSize={pageSize} country="us" category="general" apiKey={apiKey} />} />
        <Route path="/business" element={<News key="business" pageSize={pageSize} country="us" category="business" apiKey={apiKey} />} />
        <Route path="/entertainment" element={<News key="entertainment" pageSize={pageSize} country="us" category="entertainment" apiKey={apiKey} />} />
        <Route path="/health" element={<News key="health" pageSize={pageSize} country="us" category="health" apiKey={apiKey} />} />
        <Route path="/science" element={<News key="science" pageSize={pageSize} country="us" category="science" apiKey={apiKey} />} />
        <Route path="/sports" element={<News key="sports" pageSize={pageSize} country="us" category="sports" apiKey={apiKey} />} />
        <Route path="/technology" element={<News key="technology" pageSize={pageSize} country="us" category="technology" apiKey={apiKey} />} />
      </Routes>
    </Router>
  );
};

export default App;
