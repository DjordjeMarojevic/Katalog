import { useState, useEffect, useMemo, Children } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import phoneImg from "./assets/phone.jpg";
import ProductCard from "./components/ProductCard.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Products from "./data/Products.js";
import CartSidebar from "./components/CartSidebar.jsx";
import Toolbar from "./components/Toolbar.jsx";
import Checkbox from "./components/Checkbox.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage.jsx";
import Products1 from "./pages/Products.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";

function App() {
  const [numberOfProductsInCart, setnumberOfProductsInCart] = useState(0);
  const [cartProducts, setCartProducts] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [finallyPrice, setFinallyPrice] = useState(0);
  const [kupon, setKupon] = useState("");
  const fetch = async () => {
    return Products;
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

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Header num={numberOfProductsInCart} totalPrice={totalPrice} />,
      children: [
        {
          path: "/",
          element: (
            <HomePage
              totalPrice={totalPrice}
              numberOfProductsInCart={numberOfProductsInCart}
              setnumberOfProductsInCart={setnumberOfProductsInCart}
              setTotalPrice={setTotalPrice}
            />
          ),
          loader: fetch,
        },
        {
          path: "/products",
          element: <Products1 />,
          loader: fetch,
        },
        {
          path: "/products/:id",
          element: <ProductDetails />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
