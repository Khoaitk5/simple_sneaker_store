import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const ProductCard = ({ product }) => {
  const { state, addToCart, showNotification } = useContext(StoreContext);
  const [selectedSize, setSelectedSize] = useState("");
  const isAdmin = state.user?.role === "admin";
  const isOutOfStock = (product.stock || 0) === 0;
  const hasSizes = product.sizes && product.sizes.length > 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (isAdmin || isOutOfStock) return;

    if (hasSizes && !selectedSize) {
      showNotification("Please select a size first!", "warning");
      return;
    }

    addToCart(product, selectedSize);
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          className="product-image"
          alt={product.name}
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/500x500?text=No+Image";
          }}
        />
        {product.category && (
          <div className="product-badge">{product.category}</div>
        )}
      </div>
      <div className="product-card-body d-flex flex-column">
        <div className="product-brand">{product.brand}</div>
        <h5 className="product-name">{product.name}</h5>
        {product.rating && (
          <div className="product-rating mb-3">
            <span className="stars">
              {"★".repeat(Math.floor(product.rating))}
              {"☆".repeat(5 - Math.floor(product.rating))}
            </span>
            <span className="rating-text">({product.rating})</span>
          </div>
        )}
        <div className="mt-auto">
          <div className="product-price mb-3">${product.price}</div>
          {hasSizes && !isAdmin && (
            <div className="mb-3">
              <label className="form-label small d-block mb-2" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', color: '#737373' }}>
                Select Size
              </label>
              <div className="size-selector">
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
            </div>
          )}
          <div className="d-grid gap-2">
            <Link
              to={`/products/${product.id}`}
              className="btn-outline-modern"
            >
              View Details
            </Link>
            {!isAdmin && (
              <button
                className="btn-modern"
                onClick={handleAddToCart}
                disabled={isOutOfStock || (hasSizes && !selectedSize)}
              >
                {isOutOfStock
                  ? "Out of Stock"
                  : hasSizes && !selectedSize
                  ? "Select Size"
                  : "Add to Cart"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
