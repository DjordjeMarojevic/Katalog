import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import phoneImg from "./assets/phone.jpg";
import ProductCard from "./components/ProductCard.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";

function App() {
  const products = [
    {
      id: 1,
      title: "Samsung",
      price: 799,
      image: phoneImg,
      isFeatured: true,
    },
    {
      id: 2,
      title: "Iphone",
      price: 499,
      image: phoneImg,
      isFeatured: false,
    },
    {
      id: 3,
      title: "Nokia",
      price: 1299,
      image: phoneImg,
      isFeatured: false,
    },
    {
      id: 4,
      title: "Huawei",
      price: 1000,
      image: phoneImg,
      isFeatured: false,
    },
  ];

  const handleAdd = (product) => {
    alert(`Stavljeno u listu: ${product.title}`);
    product.isFeatured = true;
  };

  const handleDetails = (id) => {
    alert(`Detalji za proizvod ID: ${id}`);
  };

  return (
    <>
      <Header></Header>
      <div className="container">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            {...p}
            onAdd={() => handleAdd(p)}
            onDetails={handleDetails}
          />
        ))}
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
