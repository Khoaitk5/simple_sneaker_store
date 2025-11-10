import React from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import Checkout from "../components/Checkout";

const CheckoutPage = () => {
  const { state } = useContext(StoreContext);

  if (state.cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h2>Your cart is empty</h2>
        <p className="text-muted">Add some products to your cart first!</p>
        <Link to="/products" className="btn btn-primary">
          Go Shopping
        </Link>
      </div>
    );
  }

  return <Checkout />;
};

export default CheckoutPage;

