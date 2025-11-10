import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import ProductList from "../components/ProductList";

const Home = () => {
  const { state } = useContext(StoreContext);
  const featuredProducts = state.products.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              JUST DO IT
            </h1>
            <p className="hero-subtitle">
              Discover premium sneakers that define your style. 
              Built for performance, designed for life.
            </p>
            <Link to="/products" className="hero-button">
              Shop Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">
            Handpicked selection of our most popular sneakers
          </p>
          {featuredProducts.length > 0 ? (
            <ProductList products={featuredProducts} />
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">Loading products...</p>
            </div>
          )}
          <div className="text-center mt-5">
            <Link to="/products" className="btn-outline-modern" style={{ display: 'inline-block', width: 'auto', padding: '1rem 3rem' }}>
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
