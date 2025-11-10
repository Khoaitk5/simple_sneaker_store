// Helper function to get unique values
const getUniqueValues = (products, key) => {
  if (!products || products.length === 0) {
    return [];
  }
  const uniqueValues = [
    ...new Set(
      products
        .map((p) => p[key])
        .filter((value) => value && (typeof value === "string" ? value.trim() !== "" : true))
    ),
  ];
  return uniqueValues.sort();
};

// Helper function to filter products
const filterProducts = (products, filters) => {
  return products.filter((product) => {
    // Search filter
    const matchesSearch = !filters.searchTerm || 
      product.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      (product.description && product.description.toLowerCase().includes(filters.searchTerm.toLowerCase()));

    // Brand filter
    const matchesBrand = filters.selectedBrand === "all" || product.brand === filters.selectedBrand;

    // Category filter
    const matchesCategory = filters.selectedCategory === "all" || product.category === filters.selectedCategory;

    // Color filter
    const matchesColor = filters.selectedColor === "all" || product.color === filters.selectedColor;

    // Material filter
    const matchesMaterial = filters.selectedMaterial === "all" || product.material === filters.selectedMaterial;

    // Gender filter
    const matchesGender = filters.selectedGender === "all" || product.gender === filters.selectedGender;

    // Price filter
    const matchesMinPrice = !filters.minPrice || product.price >= parseFloat(filters.minPrice);
    const matchesMaxPrice = !filters.maxPrice || product.price <= parseFloat(filters.maxPrice);

    // Rating filter
    const matchesRating = !filters.minRating || (product.rating || 0) >= parseFloat(filters.minRating);

    return (
      matchesSearch &&
      matchesBrand &&
      matchesCategory &&
      matchesColor &&
      matchesMaterial &&
      matchesGender &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesRating
    );
  });
};

export default (state, action) => {
  switch (action.type) {
    case "SET_PRODUCTS":
      const brands = getUniqueValues(action.payload, "brand");
      const categories = getUniqueValues(action.payload, "category");
      const colors = getUniqueValues(action.payload, "color");
      const materials = getUniqueValues(action.payload, "material");
      const genders = getUniqueValues(action.payload, "gender");
      const filteredProducts = filterProducts(action.payload, state.filters);
      return {
        ...state,
        products: action.payload,
        brands,
        categories,
        colors,
        materials,
        genders,
        filteredProducts,
        loading: false,
      };
    case "SET_CART":
      return { ...state, cart: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "SET_SEARCH_TERM":
      return {
        ...state,
        filters: { ...state.filters, searchTerm: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          searchTerm: action.payload,
        }),
      };
    case "SET_SELECTED_BRAND":
      return {
        ...state,
        filters: { ...state.filters, selectedBrand: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          selectedBrand: action.payload,
        }),
      };
    case "SET_SELECTED_CATEGORY":
      return {
        ...state,
        filters: { ...state.filters, selectedCategory: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          selectedCategory: action.payload,
        }),
      };
    case "SET_SELECTED_COLOR":
      return {
        ...state,
        filters: { ...state.filters, selectedColor: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          selectedColor: action.payload,
        }),
      };
    case "SET_SELECTED_MATERIAL":
      return {
        ...state,
        filters: { ...state.filters, selectedMaterial: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          selectedMaterial: action.payload,
        }),
      };
    case "SET_SELECTED_GENDER":
      return {
        ...state,
        filters: { ...state.filters, selectedGender: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          selectedGender: action.payload,
        }),
      };
    case "SET_PRICE_RANGE":
      return {
        ...state,
        filters: {
          ...state.filters,
          minPrice: action.payload.minPrice,
          maxPrice: action.payload.maxPrice,
        },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          minPrice: action.payload.minPrice,
          maxPrice: action.payload.maxPrice,
        }),
      };
    case "SET_MIN_RATING":
      return {
        ...state,
        filters: { ...state.filters, minRating: action.payload },
        filteredProducts: filterProducts(state.products, {
          ...state.filters,
          minRating: action.payload,
        }),
      };
    case "ADD_TO_CART":
      return { ...state, cart: [...state.cart, action.payload] };
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };
    case "UPDATE_CART_ITEM":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id ? action.payload : item
        ),
      };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "LOGIN":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case "LOGOUT":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
      };
    case "SET_ORDERS":
      return { ...state, orders: action.payload };
    case "ADD_ORDER":
      return { ...state, orders: [...state.orders, action.payload] };
    case "UPDATE_ORDER_STATUS":
      return {
        ...state,
        orders: state.orders.map((order) =>
          order.id === action.payload.id
            ? { ...order, status: action.payload.status }
            : order
        ),
      };
    case "UPDATE_PRODUCT_STOCK":
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id
            ? { ...product, stock: action.payload.stock }
            : product
        ),
        filteredProducts: state.filteredProducts.map((product) =>
          product.id === action.payload.id
            ? { ...product, stock: action.payload.stock }
            : product
        ),
      };
    case "ADD_NOTIFICATION":
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      };
    case "REMOVE_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.filter(
          (n) => n.id !== action.payload
        ),
      };
    default:
      return state;
  }
};

