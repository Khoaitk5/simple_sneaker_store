import React, { useContext } from "react";
import { StoreContext } from "../context/StoreContext";
import ProductList from "../components/ProductList";

const Products = () => {
  const {
    state,
    setSearchTerm,
    setSelectedBrand,
    setSelectedCategory,
    setSelectedColor,
    setSelectedMaterial,
    setSelectedGender,
    setPriceRange,
    setMinRating,
  } = useContext(StoreContext);
  const {
    filters,
    filteredProducts,
    brands,
    categories,
    colors,
    materials,
    genders,
  } = state;

  const handleMinPriceChange = (e) => {
    setPriceRange(e.target.value, filters.maxPrice);
  };

  const handleMaxPriceChange = (e) => {
    setPriceRange(filters.minPrice, e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBrand("all");
    setSelectedCategory("all");
    setSelectedColor("all");
    setSelectedMaterial("all");
    setSelectedGender("all");
    setPriceRange("", "");
    setMinRating("");
  };

  const hasActiveFilters =
    filters.searchTerm ||
    filters.selectedBrand !== "all" ||
    filters.selectedCategory !== "all" ||
    filters.selectedColor !== "all" ||
    filters.selectedMaterial !== "all" ||
    filters.selectedGender !== "all" ||
    filters.minPrice ||
    filters.maxPrice ||
    filters.minRating;

  return (
    <div style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
      <div className="container mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-1px' }}>All Products</h1>
          {hasActiveFilters && (
            <button 
              className="btn-outline-modern" 
              onClick={clearFilters}
              style={{ width: 'auto', padding: '0.75rem 2rem' }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      <div className="container">
        <div className="row">
          {/* Filters Sidebar */}
          <div className="col-md-3 mb-4">
            <div className="filter-sidebar">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Filters</h5>
                </div>
                <div className="card-body">
                  {/* Search */}
              <div className="mb-3">
                <label htmlFor="search" className="form-label">
                  Search
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="search"
                  placeholder="Search products..."
                  value={filters.searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Brand Filter */}
              <div className="mb-3">
                <label htmlFor="brandFilter" className="form-label">
                  Brand
                </label>
                <select
                  id="brandFilter"
                  className="form-select"
                  value={filters.selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                >
                  <option value="all">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="mb-3">
                <label htmlFor="categoryFilter" className="form-label">
                  Category
                </label>
                <select
                  id="categoryFilter"
                  className="form-select"
                  value={filters.selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color Filter */}
              <div className="mb-3">
                <label htmlFor="colorFilter" className="form-label">
                  Color
                </label>
                <select
                  id="colorFilter"
                  className="form-select"
                  value={filters.selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                >
                  <option value="all">All Colors</option>
                  {colors.map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              {/* Material Filter */}
              <div className="mb-3">
                <label htmlFor="materialFilter" className="form-label">
                  Material
                </label>
                <select
                  id="materialFilter"
                  className="form-select"
                  value={filters.selectedMaterial}
                  onChange={(e) => setSelectedMaterial(e.target.value)}
                >
                  <option value="all">All Materials</option>
                  {materials.map((material) => (
                    <option key={material} value={material}>
                      {material}
                    </option>
                  ))}
                </select>
              </div>

              {/* Gender Filter */}
              <div className="mb-3">
                <label htmlFor="genderFilter" className="form-label">
                  Gender
                </label>
                <select
                  id="genderFilter"
                  className="form-select"
                  value={filters.selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                >
                  <option value="all">All</option>
                  {genders.map((gender) => (
                    <option key={gender} value={gender}>
                      {gender}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-3">
                <label className="form-label">Price Range</label>
                <div className="row g-2">
                  <div className="col-6">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={handleMinPriceChange}
                      min="0"
                    />
                  </div>
                  <div className="col-6">
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={handleMaxPriceChange}
                      min="0"
                    />
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-3">
                <label htmlFor="ratingFilter" className="form-label">
                  Minimum Rating
                </label>
                <select
                  id="ratingFilter"
                  className="form-select"
                  value={filters.minRating}
                  onChange={(e) => setMinRating(e.target.value)}
                >
                  <option value="">All Ratings</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.0">4.0+ Stars</option>
                  <option value="3.5">3.5+ Stars</option>
                  <option value="3.0">3.0+ Stars</option>
                </select>
              </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products List */}
          <div className="col-md-9">
          {filteredProducts.length > 0 ? (
            <>
              <div className="mb-3">
                <p className="text-muted">
                  Showing {filteredProducts.length} product(s)
                  {hasActiveFilters && " (filtered)"}
                </p>
              </div>
              <ProductList products={filteredProducts} />
            </>
          ) : (
            <div className="text-center py-5">
              <p className="text-muted">
                {hasActiveFilters
                  ? "No products found matching your filters."
                  : "No products available."}
              </p>
              {hasActiveFilters && (
                <button
                  className="btn btn-primary mt-3"
                  onClick={clearFilters}
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
