import { useEffect } from "react";

function Checkbox(props) {
  const CloseCheckbox = () => {
    props.setActiveCheckbox(false);
  };

  return (
    <div
      className={`checkboxContainer ${props.activeCheckbox ? "" : "inactive"}`}
    >
      <h3>Price {props.totalPrice}€</h3>
      <h5>Discount {props.discount}%</h5>
      <h1>Total price {props.finallyPrice}€</h1>
      <div className="checkboxButton">
        <button onClick={CloseCheckbox}>Close</button>
      </div>
    </div>
  );
}

export default Checkbox;
