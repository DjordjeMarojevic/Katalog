import { useState, useMemo } from "react";
import "../App.css";
import ProductCard from "../components/ProductCard.jsx";
import Footer from "../components/Footer.jsx";
import CartSidebar from "../components/CartSidebar.jsx";
import Toolbar from "../components/Toolbar.jsx";
import Checkbox from "../components/Checkbox.jsx";
import { useLoaderData, useSearchParams, useNavigate } from "react-router-dom";

function HomePage(props) {
  const loaderProducts = useLoaderData();
  const [products] = useState(loaderProducts);

  const [CartProducts, setCartProducts] = useState([]);
  const [kupon, setKupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finallyPrice, setFinallyPrice] = useState(0);
  const [activeCheckbox, setActiveCheckbox] = useState(false);

  let navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") || "";
  const category = searchParams.get("category") || "All";
  const featuredOnly = searchParams.get("featured") === "true";
  const sortOrder = searchParams.get("sort") || "price-asc";

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
      .filter((p) => category === "All" || p.category === category)
      .filter((p) => !featuredOnly || p.isFeatured);
  }, [products, query, category, featuredOnly]);

  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      if (sortOrder === "rating-desc") return b.rating - a.rating;
      return 0;
    });
  }, [filteredProducts, sortOrder]);

  const HandleCheckout = async () => {
    if (kupon === "SAVE10") {
      const newDiscount = 10;
      setDiscount(newDiscount);
      const finalPrice =
        props.totalPrice - (props.totalPrice * newDiscount) / 100;
      setFinallyPrice(finalPrice);
    } else {
      setDiscount(0);
      setFinallyPrice(props.totalPrice);
    }
    setActiveCheckbox(true);
  };
  const handleDetails = (id) => {
    navigate(`/products/${id}`);
  };

  const handleAdd = (product) => {
    props.setnumberOfProductsInCart(props.numberOfProductsInCart + 1);
    props.setTotalPrice(props.totalPrice + product.price);

    setCartProducts((prev) => {
      const exists = prev.find((prod) => prod.id === product.id);
      if (exists) {
        return prev.map((prod) =>
          prod.id === product.id
            ? { ...prod, quantity: prod.quantity + 1 }
            : prod
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  return (
    <>
      <div className={`${activeCheckbox ? "invisible" : ""}`}>
        <div className="container">
          <CartSidebar
            products={CartProducts}
            setProducts={setCartProducts}
            totalPrice={props.totalPrice}
            setTotalPrice={props.setTotalPrice}
            numberOfProductsInCart={props.numberOfProductsInCart}
            setnumberOfProductsInCart={props.setnumberOfProductsInCart}
            kupon={kupon}
            setKupon={setKupon}
            OnCheckout={HandleCheckout}
          />

          <div className="Gridcontainer">
            {sortedProducts.length === 0 ? (
              <div className="nothingFound">
                <p>Nothing found</p>
              </div>
            ) : (
              sortedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  {...p}
                  onAdd={() => handleAdd(p)}
                  onDetails={() => handleDetails(p.id)}
                />
              ))
            )}
          </div>

          <Toolbar
            query={query}
            setQuery={(val) =>
              setSearchParams({
                query: val,
                category,
                featured: featuredOnly,
                sort: sortOrder,
              })
            }
            category={category}
            setCategory={(val) =>
              setSearchParams({
                query,
                category: val,
                featured: featuredOnly,
                sort: sortOrder,
              })
            }
            featuredOnly={featuredOnly}
            setFeaturedOnly={(val) =>
              setSearchParams({
                query,
                category,
                featured: val,
                sort: sortOrder,
              })
            }
            sortOrder={sortOrder}
            setSortOrder={(val) =>
              setSearchParams({
                query,
                category,
                featured: featuredOnly,
                sort: val,
              })
            }
            products={products}
          />
        </div>
        <Footer />
      </div>
      <Checkbox
        totalPrice={props.totalPrice}
        discount={discount}
        numOfItems={props.numberOfProductsInCart}
        finallyPrice={finallyPrice}
        activeCheckbox={activeCheckbox}
        setActiveCheckbox={setActiveCheckbox}
      />
    </>
  );
}

export default HomePage;
