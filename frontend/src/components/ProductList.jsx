import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null); // For Modal

  // Fetch products when search/category changes
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${API_URL}/products`, {
          params: { search, category }
        });
        setProducts(res.data.data);
      } catch (err) {
        console.error("Failed to fetch products", err);
      }
    };
    fetchProducts();
  }, [search, category]);

  return (
    <div>
      <h2>Our Products</h2>
      
      {/* Search & Filter Controls */}
      <div className="controls">
        <input 
          className="input-group"
          type="text" 
          placeholder="Search products..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
        <select 
          className="input-group" 
          value={category} 
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      {/* Product Grid */}
      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <div className="card-image">
              <img 
                src={p.image_url} 
                alt={p.name}
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.style.background = 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)';
                }}
              />
            </div>
            <div className="card-body">
              <h3>{p.name}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem' }}>{p.short_desc}</p>
              <div className="price">${p.price}</div>
              <button className="btn" onClick={() => setSelectedProduct(p)}>
                View Details & Enquire
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Enquiry Modal */}
      {selectedProduct && (
        <EnquiryModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}

// Sub-component for the Modal form
function EnquiryModal({ product, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState(''); // success or error msg

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/enquiries`, {
        product_id: product.id,
        ...formData
      });
      setStatus('success');
      // Clear form after 2 seconds and close
      setTimeout(onClose, 2000);
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="modal-overlay">
        <div className="modal" style={{ textAlign: 'center' }}>
          <h3 style={{ color: 'green' }}>Enquiry Sent!</h3>
          <p>We will get back to you soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>&times;</button>
        <h2>{product.name}</h2>
        <p>{product.long_desc}</p>
        <hr />
        <h3>Send Enquiry</h3>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name *</label>
            <input 
              required 
              type="text" 
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input 
              required 
              type="email" 
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input 
              type="tel" 
              value={formData.phone}
              onChange={e => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="form-group">
            <label>Message *</label>
            <textarea 
              required 
              rows="3"
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>
          {status === 'error' && <p className="error">Failed to send. Please try again.</p>}
          <button type="submit" className="btn">Submit Enquiry</button>
        </form>
      </div>
    </div>
  );
}