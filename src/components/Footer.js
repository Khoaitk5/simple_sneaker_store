import React from "react";

const Footer = () => {
  return (
    <footer className="footer-modern">
      <div className="container">
        <div className="row mb-5">
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '1.25rem' }}>SNEAKER</h5>
            <p style={{ color: '#a3a3a3', lineHeight: '1.8' }}>
              Premium sneakers for every step of your journey.
            </p>
          </div>
          <div className="col-md-2 mb-4 mb-md-0">
            <h6 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Shop</h6>
            <ul className="list-unstyled" style={{ lineHeight: '2' }}>
              <li><a href="/products">All Products</a></li>
              <li><a href="/products">New Arrivals</a></li>
              <li><a href="/products">Best Sellers</a></li>
            </ul>
          </div>
          <div className="col-md-2 mb-4 mb-md-0">
            <h6 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Support</h6>
            <ul className="list-unstyled" style={{ lineHeight: '2' }}>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Shipping</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
          <div className="col-md-2 mb-4 mb-md-0">
            <h6 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>About</h6>
            <ul className="list-unstyled" style={{ lineHeight: '2' }}>
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
            </ul>
          </div>
          <div className="col-md-2">
            <h6 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Connect</h6>
            <ul className="list-unstyled" style={{ lineHeight: '2' }}>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
        </div>
        <hr style={{ borderColor: '#404040', margin: '2rem 0' }} />
        <div className="text-center" style={{ paddingTop: '2rem' }}>
          <p className="mb-0" style={{ color: '#a3a3a3', fontSize: '0.875rem' }}>
            &copy; 2024 SNEAKER. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
