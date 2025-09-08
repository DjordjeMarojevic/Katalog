import { useState, useEffect, useMemo } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import phoneImg from "./assets/phone.jpg";
import ProductCard from "./components/ProductCard.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Products from "./data/Products.js";
import SideBar from "./components/SideBar.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Checkbox from "./components/Checkbox.jsx";

function App() {
  const [products, setProducts] = useState([]);
  const [numberOfProductsInCart, setnumberOfProductsInCart] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [CartProducts, setCartProducts] = useState([]);

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState("price-asc");

  const [kupon, setKupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [finallyPrice, setFinallyPrice] = useState(0);

  const [activeCheckbox, setActiveCheckbox] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setProducts(Products);
      } catch (err) {
        console.log(err);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
      .filter((p) => category == "All" || p.category === category)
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

  const filterProducts = () => {
    console.log(query, category, featuredOnly);
    setProducts(sortedProducts);
  };

  const handleAdd = (product) => {
    let a = numberOfProductsInCart + 1;
    setnumberOfProductsInCart(a);
    setTotalPrice(totalPrice + product.price);
    setCartProducts((prev) => {
      const exists = prev.find((prod) => prod.id === product.id);

      if (exists) {
        return prev.map((prod) =>
          prod.id === product.id
            ? {
                ...prod,
                quantity: prod.quantity + 1,
              }
            : prod
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const handleDetails = (id) => {
    alert(`Detalji za proizvod ID: ${id}`);
    setFlag(false);
  };

  const HandleCheckout = async () => {
    if (kupon === "SAVE10") {
      const newDiscount = 10;
      setDiscount(newDiscount);
      const finalPrice = totalPrice - (totalPrice * newDiscount) / 100;
      setFinallyPrice(finalPrice);
    } else {
      setDiscount(0);
      setFinallyPrice(totalPrice);
    }

    setActiveCheckbox(true);
  };

  return (
    <>
      <div className={`${activeCheckbox ? "invisible" : ""}`}>
        <Header totalPrice={totalPrice} num={numberOfProductsInCart}></Header>
        <div className="container">
          <SideBar
            products={CartProducts}
            setProducts={setCartProducts}
            totalPrice={totalPrice}
            setTotalPrice={setTotalPrice}
            numberOfProductsInCart={numberOfProductsInCart}
            setnumberOfProductsInCart={setnumberOfProductsInCart}
            kupon={kupon}
            setKupon={setKupon}
            OnCheckout={HandleCheckout}
          ></SideBar>

          <div className="Gridcontainer">
            {products.length === 0 ? (
              <div className="nothingFound">
                <p>Nothing found</p>
              </div>
            ) : (
              products.map((p) => (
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
            setQuery={setQuery}
            category={category}
            setCategory={setCategory}
            featuredOnly={featuredOnly}
            setFeaturedOnly={setFeaturedOnly}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            products={products}
            onFilter={filterProducts}
          ></Toolbar>
        </div>
        <Footer></Footer>
      </div>
      <Checkbox
        totalPrice={totalPrice}
        discount={discount}
        numOfItems={numberOfProductsInCart}
        finallyPrice={finallyPrice}
        activeCheckbox={activeCheckbox}
        setActiveCheckbox={setActiveCheckbox}
      ></Checkbox>
    </>
  );
}

export default App;
