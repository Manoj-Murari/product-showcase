import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import Admin from './components/Admin';
import './App.css';

function App() {
  return (
    <Router>
      <nav>
        <div className="logo">
          <Link to="/">GVCC Showcase</Link>
        </div>
        <div className="links">
          <Link to="/">Products</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;