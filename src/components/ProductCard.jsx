import React from "react";
import { Card, CardDescription, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
   <Link to={`/products/${product.slug}`} className="group">
    <div>
      <Card className="p-3">
        <img
          className="h-[260px] w-full group-hover:scale-105 duration-500 object-cover rounded-2xl"
          src={product.images[0]}
        />
        <Link to={`/products/${product.slug}`} state={{ product }}>
          <CardTitle  className="line-clamp-1">{product.title}</CardTitle>
        </Link>
        <CardDescription className="line-clamp-2">
          {product.description}
        </CardDescription>
        <Link to={`/products/${product.slug}`} state={{ product }}>
          <Button>See details</Button>
        </Link>
      </Card>
    </div>
   </Link>
  );
};

export default ProductCard;
