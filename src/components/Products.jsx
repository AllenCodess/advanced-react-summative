import React, { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

function Products() {
  const { products } = useContext(ProductContext);

  return (
    <div>
      <h2>Available Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p>Origin: {p.origin}</p>
            <p>${p.price}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
