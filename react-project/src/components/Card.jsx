import React from "react";

function Card({ children }) {
  return <div className="kartica">{children}</div>;
}

Card.Header = function CardHeader({ children }) {
  return <div className="card-header">{children}</div>;
};

Card.Media = function CardMedia({ children }) {
  return <div className="card-media">{children}</div>;
};

Card.Body = function CardBody({ children }) {
  return <div className="card-body">{children}</div>;
};

Card.Actions = function CardActions({ children }) {
  return <div className="card-actions">{children}</div>;
};

export default Card;
