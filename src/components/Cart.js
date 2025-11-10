import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const Cart = () => {
  const { state, removeFromCart, updateCartItem } = useContext(StoreContext);

  const getProductStock = (productId) => {
    const product = state.products.find((p) => p.id === productId);
    return product?.stock || 0;
  };

  const handleQuantityChange = (item, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(item.id);
    } else {
      const availableStock = getProductStock(item.id);
      if (newQuantity > availableStock) {
        alert(
          `Only ${availableStock} items available in stock.`
        );
        return;
      }
      updateCartItem(item.id, { ...item, quantity: newQuantity });
    }
  };

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  if (state.cart.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p className="text-muted">Add some products to your cart!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Shopping Cart</h2>
      {state.cart.map((item) => (
        <div key={item.id} className="card mb-3">
          <div className="card-body">
            <div className="row align-items-center">
              <div className="col-md-2">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image rounded"
                  onError={(e) => {
                    e.target.src = "https://via.placeholder.com/80?text=No+Image";
                  }}
                />
              </div>
              <div className="col-md-4">
                <h5 className="mb-1">{item.name}</h5>
                {item.selectedSize && (
                  <p className="mb-1">
                    <span className="badge bg-primary">Size {item.selectedSize}</span>
                  </p>
                )}
                <p className="text-muted mb-0 small">{item.description}</p>
                <small className="text-muted">
                  Stock: {getProductStock(item.id)} available
                </small>
              </div>
              <div className="col-md-2">
                <p className="price mb-0">${item.price}</p>
              </div>
              <div className="col-md-2">
                <div className="input-group">
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() =>
                      handleQuantityChange(item, (item.quantity || 1) - 1)
                    }
                  >
                    -
                  </button>
                  <input
                    type="number"
                    className="form-control quantity-input"
                    value={item.quantity || 1}
                    min="1"
                    max={getProductStock(item.id)}
                    onChange={(e) =>
                      handleQuantityChange(item, parseInt(e.target.value) || 1)
                    }
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() =>
                      handleQuantityChange(item, (item.quantity || 1) + 1)
                    }
                    disabled={(item.quantity || 1) >= getProductStock(item.id)}
                  >
                    +
                  </button>
                </div>
                {(item.quantity || 1) > getProductStock(item.id) && (
                  <small className="text-danger">
                    Exceeds available stock!
                  </small>
                )}
              </div>
              <div className="col-md-2 text-end">
                <p className="price mb-2">
                  ${(item.price * (item.quantity || 1)).toFixed(2)}
                </p>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
      <div className="card mt-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h4>Total: <span className="price">${total.toFixed(2)}</span></h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

