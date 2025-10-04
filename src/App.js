import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Products from './Products';
import Alphonso from './Alphonso';
import Kesar from './Kesar';
import Hapus from './Hapus';
import Totapuri from './Totapuri';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/alphonso" element={<Alphonso />} />
        <Route path="/kesar" element={<Kesar />} />
        <Route path="/hapus" element={<Hapus />} />
        <Route path="/totapuri" element={<Totapuri />} />
      </Routes>
    </Router>
  );
}

export default App;
