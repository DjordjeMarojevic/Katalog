import { useLoaderData } from "react-router-dom";
import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { useNavigate } from "react-router-dom";

function Products1() {
  const navigate = useNavigate();
  const loaderProducts = useLoaderData();
  const [products, setProducts] = useState(loaderProducts);

  return (
    <div className="ProductsContainer">
      <ul>
        {products.map((p) => {
          return (
            <li>
              <ProductCard
                key={p.id}
                {...p}
                onAdd={() => handleAdd(p)}
                onDetails={() => handleDetails(p.id)}
              />
            </li>
          );
        })}
      </ul>
      <button onClick={() => navigate("..")}>Back to list</button>
    </div>
  );
}

export default Products1;
