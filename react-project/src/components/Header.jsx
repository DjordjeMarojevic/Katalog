import { Outlet } from "react-router";
import img from "../assets/cart.jpg";
function Header(props) {
  return (
    <>
      <header className="header">
        <div className="cartDiv">
          <img src={img}></img>
          <h3>
            {props.num} products Total price: {props.totalPrice}€
          </h3>
        </div>
      </header>
      <Outlet></Outlet>
    </>
  );
}

export default Header;
