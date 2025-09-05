import Card from "./Card.jsx";

function ProductCard(props) {
  return (
    <Card>
      <div className="productCard">
        <img src={props.image} alt={props.title} />
      </div>
      <h2 className={`${props.isFeatured ? "card1" : "card2"}`}>
        {props.title}
      </h2>
      <p>{props.price}e</p>
      <div>
        <button onClick={props.onAdd}>Add to cart</button>
        <button onClick={() => props.onDetails(props.id)}>Details</button>
      </div>
    </Card>
  );
}

export default ProductCard;
