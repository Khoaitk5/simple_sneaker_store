import { createContext, useReducer, useEffect } from "react";
import StoreReducer from "./StoreReducer";
import * as api from "../services/api";

const initialState = {
  products: [],
  cart: [],
  loading: false,
  error: null,
  filters: {
    searchTerm: "",
    selectedBrand: "all",
    selectedCategory: "all",
    selectedColor: "all",
    selectedMaterial: "all",
    selectedGender: "all",
    minPrice: "",
    maxPrice: "",
    minRating: "",
  },
  filteredProducts: [],
  brands: [],
  categories: [],
  colors: [],
  materials: [],
  genders: [],
  user: null,
  isAuthenticated: false,
  orders: [],
  notifications: [],
};

export const StoreContext = createContext(initialState);

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(StoreReducer, initialState);

  // Load products on mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        dispatch({ type: "SET_LOADING", payload: true });
        const response = await api.getProducts();
        dispatch({ type: "SET_PRODUCTS", payload: response.data });
      } catch (error) {
        dispatch({ type: "SET_ERROR", payload: error.message });
      }
    };

    const loadCart = async () => {
      try {
        const response = await api.getCart();
        dispatch({ type: "SET_CART", payload: response.data });
      } catch (error) {
        console.error("Error loading cart:", error);
      }
    };

    loadProducts();
    loadCart();
  }, []);

  const showNotification = (message, type = "success", duration = 3000) => {
    const id = Date.now();
    dispatch({
      type: "ADD_NOTIFICATION",
      payload: { id, message, type, duration },
    });
  };

  const removeNotification = (id) => {
    dispatch({ type: "REMOVE_NOTIFICATION", payload: id });
  };

  const addToCart = async (product, selectedSize = "") => {
    try {
      // Check if product is in stock
      if ((product.stock || 0) === 0) {
        showNotification("This product is out of stock!", "error");
        return;
      }

      // Check if size is required
      if (product.sizes && product.sizes.length > 0 && !selectedSize) {
        showNotification("Please select a size first!", "warning");
        return;
      }

      // Check if product with same size already in cart
      const existingItem = state.cart.find(
        (item) => item.id === product.id && item.selectedSize === selectedSize
      );
      if (existingItem) {
        const newQuantity = (existingItem.quantity || 1) + 1;
        if (newQuantity > product.stock) {
          showNotification(
            `Only ${product.stock} items available in stock. You already have ${existingItem.quantity || 1} in your cart.`,
            "warning"
          );
          return;
        }
        await updateCartItem(existingItem.id, {
          ...existingItem,
          quantity: newQuantity,
        });
        showNotification(
          `Updated quantity: ${product.name}${selectedSize ? ` (Size ${selectedSize})` : ""} (${newQuantity} items)`,
          "success"
        );
        return;
      }

      const cartItem = {
        ...product,
        quantity: 1,
        selectedSize: selectedSize || null,
      };
      const response = await api.addToCart(cartItem);
      dispatch({ type: "ADD_TO_CART", payload: response.data });
      showNotification(
        `${product.name}${selectedSize ? ` (Size ${selectedSize})` : ""} added to cart!`,
        "success"
      );
    } catch (error) {
      console.error("Error adding to cart:", error);
      showNotification("Failed to add product to cart", "error");
    }
  };

  const removeFromCart = async (id) => {
    try {
      const item = state.cart.find((item) => item.id === id);
      await api.removeFromCart(id);
      dispatch({ type: "REMOVE_FROM_CART", payload: id });
      if (item) {
        showNotification(`${item.name} removed from cart`, "info");
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
      showNotification("Failed to remove item from cart", "error");
    }
  };

  const updateCartItem = async (id, item) => {
    try {
      // Check stock availability
      const product = state.products.find((p) => p.id === item.id);
      if (product && item.quantity > product.stock) {
        showNotification(
          `Only ${product.stock} items available in stock. Cannot update quantity.`,
          "warning"
        );
        return;
      }

      const response = await api.updateCartItem(id, item);
      dispatch({ type: "UPDATE_CART_ITEM", payload: response.data });
    } catch (error) {
      console.error("Error updating cart:", error);
      showNotification("Failed to update cart item", "error");
    }
  };

  const clearCart = async () => {
    try {
      await api.clearCart();
      dispatch({ type: "CLEAR_CART" });
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const setSearchTerm = (searchTerm) => {
    dispatch({ type: "SET_SEARCH_TERM", payload: searchTerm });
  };

  const setSelectedBrand = (brand) => {
    dispatch({ type: "SET_SELECTED_BRAND", payload: brand });
  };

  const setSelectedCategory = (category) => {
    dispatch({ type: "SET_SELECTED_CATEGORY", payload: category });
  };

  const setSelectedColor = (color) => {
    dispatch({ type: "SET_SELECTED_COLOR", payload: color });
  };

  const setSelectedMaterial = (material) => {
    dispatch({ type: "SET_SELECTED_MATERIAL", payload: material });
  };

  const setSelectedGender = (gender) => {
    dispatch({ type: "SET_SELECTED_GENDER", payload: gender });
  };

  const setPriceRange = (minPrice, maxPrice) => {
    dispatch({
      type: "SET_PRICE_RANGE",
      payload: { minPrice, maxPrice },
    });
  };

  const setMinRating = (rating) => {
    dispatch({ type: "SET_MIN_RATING", payload: rating });
  };

  // Auth functions
  const loginUser = async (email, password) => {
    try {
      const response = await api.getUsers();
      const users = response.data;
      const user = users.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        const { password: _, ...userWithoutPassword } = user;
        dispatch({ type: "LOGIN", payload: userWithoutPassword });
        localStorage.setItem("user", JSON.stringify(userWithoutPassword));
        return { success: true, user: userWithoutPassword };
      } else {
        return { success: false, error: "Invalid email or password" };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const registerUser = async (userData) => {
    try {
      const response = await api.getUsers();
      const users = response.data;
      const existingUser = users.find((u) => u.email === userData.email);
      if (existingUser) {
        return { success: false, error: "Email already exists" };
      }
      const newUser = {
        ...userData,
        id: users.length + 1,
        role: "user",
      };
      // In a real app, you would POST to /users
      const { password: _, ...userWithoutPassword } = newUser;
      dispatch({ type: "LOGIN", payload: userWithoutPassword });
      localStorage.setItem("user", JSON.stringify(userWithoutPassword));
      return { success: true, user: userWithoutPassword };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logoutUser = () => {
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("user");
  };

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: "LOGIN", payload: user });
      } catch (error) {
        console.error("Error loading user from localStorage:", error);
      }
    }
  }, []);

  // Load orders for admin
  useEffect(() => {
    const loadOrders = async () => {
      if (state.isAuthenticated && state.user?.role === "admin") {
        try {
          const response = await api.getOrders();
          dispatch({ type: "SET_ORDERS", payload: response.data });
        } catch (error) {
          console.error("Error loading orders:", error);
        }
      }
    };
    loadOrders();
  }, [state.isAuthenticated, state.user]);

  const createOrder = async (orderData) => {
    try {
      // Check stock availability before creating order
      for (const item of orderData.items) {
        const product = state.products.find((p) => p.id === item.id);
        if (!product) {
          return { success: false, error: `Product ${item.name} not found` };
        }
        const quantity = item.quantity || 1;
        if (product.stock < quantity) {
          return {
            success: false,
            error: `Insufficient stock for ${item.name}. Available: ${product.stock}, Requested: ${quantity}`,
          };
        }
      }

      // Create order
      const order = {
        ...orderData,
        id: Date.now(),
        userId: state.user?.id,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      const response = await api.createOrder(order);

      // Update stock for each item
      for (const item of orderData.items) {
        const product = state.products.find((p) => p.id === item.id);
        if (product) {
          const newStock = product.stock - (item.quantity || 1);
          await api.updateProductStock(item.id, newStock);
          // Update local state
          dispatch({
            type: "UPDATE_PRODUCT_STOCK",
            payload: { id: item.id, stock: newStock },
          });
        }
      }

      dispatch({ type: "ADD_ORDER", payload: response.data });
      return { success: true, order: response.data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      await api.updateOrderStatus(orderId, newStatus);
      dispatch({
        type: "UPDATE_ORDER_STATUS",
        payload: { id: orderId, status: newStatus },
      });
      showNotification(`Order status updated to ${newStatus}`, "success");
      return { success: true };
    } catch (error) {
      console.error("Error updating order status:", error);
      showNotification("Failed to update order status", "error");
      return { success: false, error: error.message };
    }
  };

  return (
    <StoreContext.Provider
      value={{
        state,
        addToCart,
        removeFromCart,
        updateCartItem,
        clearCart,
        setSearchTerm,
        setSelectedBrand,
        setSelectedCategory,
        setSelectedColor,
        setSelectedMaterial,
        setSelectedGender,
        setPriceRange,
        setMinRating,
        loginUser,
        registerUser,
        logoutUser,
        createOrder,
        updateOrderStatus,
        showNotification,
        removeNotification,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

