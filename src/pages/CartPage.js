import React from "react";
import { Link } from "react-router-dom";
import Cart from "../components/Cart";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";

const CartPage = () => {
  const { state } = useContext(StoreContext);
  const isAdmin = state.user?.role === "admin";

  if (isAdmin) {
    return (
      <div className="text-center py-5">
        <h2>Access Denied</h2>
        <p className="text-muted">Admin accounts cannot access the cart.</p>
        <Link to="/admin" className="btn btn-primary">
          Go to Admin Dashboard
        </Link>
      </div>
    );
  }

  const total = state.cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div>
      <Cart />
      {state.cart.length > 0 && (
        <div className="text-center mt-4">
          <Link to="/checkout" className="btn btn-primary btn-lg">
            Proceed to Checkout
          </Link>
        </div>
      )}
    </div>
  );
};

export default CartPage;

