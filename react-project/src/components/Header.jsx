import cartImg from "../assets/cart.jpg";

function Header(props) {
  return (
    <header className="header">
      <div className="cartDiv">
        <img src={cartImg}></img>
        <h3>
          {props.num} products Total price: {props.totalPrice}€
        </h3>
      </div>
    </header>
  );
}

export default Header;
