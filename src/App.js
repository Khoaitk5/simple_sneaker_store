import React, { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider, StoreContext } from "./context/StoreContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import ToastContainer from "./components/ToastContainer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";

const AppContent = () => {
  const { state, removeNotification } = useContext(StoreContext);

  return (
    <>
      <Header />
      <main className="container mt-4 mb-4 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<CartPage />} />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <CheckoutPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requireAdmin={true}>
                <Admin />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
      <ToastContainer
        notifications={state.notifications}
        removeNotification={removeNotification}
      />
    </>
  );
};

function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <AppContent />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;

