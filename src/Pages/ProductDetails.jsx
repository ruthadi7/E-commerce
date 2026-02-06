import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { products } from "./Home"; // reuse product list
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const { dispatch } = useCart();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div>
      <h1 style={{textAlign:"center"}}>Product Description </h1>
      <h2>{product.name}</h2>
      <img id="imgg" src={product.image} alt={product.name} />
      <h3><strong>Price:</strong> ${product.price}</h3>
      <p id="para"><strong>Description:</strong> {product.description}</p>
      <button onClick={() => dispatch({ type: "ADD", product })}>
        Add to Cart
      </button>
    </div>
  );
}