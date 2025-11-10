import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">No products found.</p>
      </div>
    );
  }

  return (
    <div className="row">
      {products.map((product) => (
        <div key={product.id} className="col-md-4 col-sm-6 mb-4">
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
};

export default ProductList;

