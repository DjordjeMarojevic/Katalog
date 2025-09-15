import { useNavigate } from "react-router-dom";

function CartSidebar(props) {
  const handleDelete = (product) => {
    if (product.quantity > 0) {
      let a = props.numberOfProductsInCart - 1;
      props.setnumberOfProductsInCart(a);
      props.setTotalPrice(props.totalPrice - product.price);
      product.quantity--;

      if (product.quantity == 0) {
        props.setProducts((prevItems) =>
          prevItems.filter((item) => item.id !== product.id)
        );
      }
    }
  };

  const handleAddOneProduct = (product) => {
    let a = props.numberOfProductsInCart + 1;
    props.setnumberOfProductsInCart(a);
    props.setTotalPrice(props.totalPrice + product.price);
    product.quantity++;
  };

  return (
    <div className="sideBar">
      {props.products.map((el) => {
        return (
          <div className="sidebarContainer" key={el.id}>
            <p>
              {el.title} - {el.quantity}x
            </p>
            <button
              className="addButton"
              onClick={(p) => handleAddOneProduct(el)}
            >
              Add
            </button>
            <button className="deleteButton" onClick={(p) => handleDelete(el)}>
              Delete
            </button>
          </div>
        );
      })}
      <input
        type="text"
        placeholder="KUPON"
        className="kupon"
        onChange={(e) => props.setKupon(e.target.value)}
      ></input>
      <p>
        Ukucaj <b>SAVE10</b> i dobijas 10% popusta
      </p>
      <div className="sidebarButton">
        <button
          disabled={props.products.length === 0}
          onClick={props.OnCheckout}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartSidebar;
