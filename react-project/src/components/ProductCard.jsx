import Card from "./Card.jsx";

function ProductCard(props) {
  return (
    <Card>
      <Card.Media>
        <img src={props.image} alt={props.title} />
      </Card.Media>
      <Card.Header>
        <h2 className={`${props.isFeatured ? "card1" : "card2"}`}>
          {props.title} {props.isFeatured ? "⭐" : ""}
        </h2>
      </Card.Header>
      <Card.Body>
        <p>{props.price}€</p>
      </Card.Body>
      <Card.Actions>
        <button onClick={props.onAdd}>Add to cart</button>
        <button onClick={props.onDetails}>Details</button>
      </Card.Actions>
    </Card>
  );
}

export default ProductCard;
