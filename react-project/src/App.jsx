import { useState, useEffect } from "react";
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

function App() {
  const [products, setProducts] = useState([]);
  const [numberOfProductsInCart, setnumberOfProductsInCart] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [CartProducts, setCartProducts] = useState([]);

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

  const handleAdd = (product) => {
    let a = numberOfProductsInCart + 1;
    setnumberOfProductsInCart(a);
    setTotalPrice(totalPrice + product.price);
    setCartProducts((prev) =>
      prev.some((prod) => prod.id === product.id)
        ? prev.map((prod) =>
            prod.id === product.id
              ? { ...prod, quantity: prod.quantity + 1 }
              : prod
          )
        : [...prev, { ...product, quantity: 1 }]
    );
  };

  const handleDetails = (id) => {
    alert(`Detalji za proizvod ID: ${id}`);
    setFlag(false);
  };

  return (
    <>
      <Header totalPrice={totalPrice} num={numberOfProductsInCart}></Header>
      <div className="container">
        <SideBar
          products={CartProducts}
          setProducts={setCartProducts}
          totalPrice={totalPrice}
          setTotalPrice={setTotalPrice}
          numberOfProductsInCart={numberOfProductsInCart}
          setnumberOfProductsInCart={setnumberOfProductsInCart}
        ></SideBar>
        <div className="Gridcontainer">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              {...p}
              onAdd={() => handleAdd(p)}
              onDetails={handleDetails}
            />
          ))}
        </div>

        <Toolbar products={products}></Toolbar>
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
