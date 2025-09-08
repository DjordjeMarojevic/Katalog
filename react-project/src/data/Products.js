import img1 from "../assets/mobilephone.jpg";
import img2 from "../assets/tshirt.jpg";
import img3 from "../assets/headphone1.webp";
import img4 from "../assets/coffe.jpg";
import img5 from "../assets/backpack.jpg";

const Products = [
  {
    id: 1,
    title: "Vintage Leather Backpack",
    price: 80,
    image: img5,
    category: "Accessories",
    rating: 4.5,
    isFeatured: true,
  },
  {
    id: 2,
    title: "Classic White Sneakers",
    price: 60,
    image: img2,
    category: "Footwear",
    rating: 4.2,
    isFeatured: false,
  },
  {
    id: 3,
    title: "Wireless Over-Ear Headphones",
    price: 130,
    image: img3,
    category: "Electronics",
    rating: 4.8,
    isFeatured: true,
  },
  {
    id: 4,
    title: "Ceramic Coffee Mug Set",
    price: 25,
    image: img4,
    category: "Home & Kitchen",
    rating: 4.1,
    isFeatured: false,
  },
  {
    id: 5,
    title: "Organic Cotton T-Shirt",
    price: 20,
    image: img2,
    category: "Apparel",
    rating: 4.0,
    isFeatured: true,
  },
];

export default Products;
