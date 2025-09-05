function SideBar(props) {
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
          <div className="sidebarContainer">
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

      <button disabled={props.products.length === 0} id="checkout">
        Checkout
      </button>
    </div>
  );
}

export default SideBar;
