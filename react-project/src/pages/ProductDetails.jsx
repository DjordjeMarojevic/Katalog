import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Products from "../data/Products.js";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const found = Products.find((p) => p.id === Number(id));
    setProduct(found || null);
  }, [id]);

  if (!product) {
    return <p>Product not found</p>;
  }

  return (
    <div className="ProductsContainer">
      <ProductCard
        key={product.id}
        {...product}
        onAdd={() => console.log("Add to cart:", product)}
        onDetails={() => console.log("Details for:", product.id)}
      />
    </div>
  );
}

export default ProductDetails;
