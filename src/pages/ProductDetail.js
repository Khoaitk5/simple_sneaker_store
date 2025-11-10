import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import * as api from "../services/api";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, addToCart, showNotification } = useContext(StoreContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("");
  const isAdmin = state.user?.role === "admin";

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const response = await api.getProductById(id);
        setProduct(response.data);
      } catch (error) {
        console.error("Error loading product:", error);
        navigate("/products");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id, navigate]);

  const isOutOfStock = product && (product.stock || 0) === 0;
  const hasSizes = product && product.sizes && product.sizes.length > 0;

  const handleAddToCart = () => {
    if (!product || isAdmin || isOutOfStock) return;

    if (hasSizes && !selectedSize) {
      showNotification("Please select a size first!", "warning");
      return;
    }

    addToCart(product, selectedSize);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-5">
        <h2>Product not found</h2>
        <button className="btn btn-primary mt-3" onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-5 mb-md-0">
            <div className="product-image-wrapper" style={{ maxHeight: '600px' }}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/500x500?text=No+Image";
                }}
              />
            </div>
          </div>
          <div className="col-md-6">
        <div className="product-brand mb-2">{product.brand}</div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-1px', marginBottom: '1rem', lineHeight: '1.2' }}>
          {product.name}
        </h1>
        {product.rating && (
          <div className="product-rating mb-4">
            <span className="stars" style={{ fontSize: '1.25rem' }}>
              {"★".repeat(Math.floor(product.rating))}
              {"☆".repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="rating-text" style={{ fontSize: '1rem' }}> ({product.rating})</span>
          </div>
        )}
        <div className="product-price mb-4" style={{ fontSize: '2rem' }}>${product.price}</div>
        <p className="mb-3">
          {isOutOfStock ? (
            <span className="badge bg-danger fs-6">Out of Stock</span>
          ) : (
            <span className="badge bg-success fs-6">
              In Stock ({product.stock} available)
            </span>
          )}
        </p>
        <p className="text-muted mb-5" style={{ fontSize: '1.125rem', lineHeight: '1.8' }}>{product.description}</p>
        
        {/* Product Details */}
        <div className="mb-5" style={{ borderTop: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5', padding: '2rem 0' }}>
          <h6 style={{ fontWeight: 700, marginBottom: '1.5rem', fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Product Details</h6>
          <div className="row">
            {product.material && (
              <div className="col-6 mb-3">
                <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: '#737373', marginBottom: '0.5rem' }}>Material</div>
                <div style={{ fontSize: '1rem', fontWeight: 500 }}>{product.material}</div>
              </div>
            )}
            {product.gender && (
              <div className="col-6 mb-3">
                <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: '#737373', marginBottom: '0.5rem' }}>Gender</div>
                <div style={{ fontSize: '1rem', fontWeight: 500 }}>{product.gender}</div>
              </div>
            )}
          </div>
        </div>

        {/* Size Selection */}
        {hasSizes && !isAdmin && (
          <div className="mb-5">
            <label className="form-label d-block mb-3" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: '#737373' }}>
              Select Size *
            </label>
            <div className="size-selector size-selector-large">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-option ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && (
              <small className="text-danger d-block mt-2" style={{ fontSize: '0.875rem' }}>
                Please select a size to add to cart
              </small>
            )}
          </div>
        )}

        <div className="d-grid gap-3">
          {!isAdmin && (
            <button
              className="btn-modern"
              onClick={handleAddToCart}
              disabled={isOutOfStock || (hasSizes && !selectedSize)}
              style={{ fontSize: '1rem', padding: '1.25rem 2rem' }}
            >
              {isOutOfStock
                ? "Out of Stock"
                : hasSizes && !selectedSize
                ? "Select Size First"
                : "Add to Cart"}
            </button>
          )}
          {isAdmin && (
            <div className="alert alert-info" role="alert" style={{ borderRadius: 0, border: 'none', backgroundColor: '#f5f5f5', color: '#737373' }}>
              Admin accounts cannot add items to cart.
            </div>
          )}
          <button
            className="btn-outline-modern"
            onClick={() => navigate("/products")}
          >
            Back to Products
          </button>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

