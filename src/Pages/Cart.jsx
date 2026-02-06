import { useCart } from "../context/CartContext";
import "./Cart.css";

export default function Cart() {
  const { cart, dispatch } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return <h2 className="fade-text">Your cart is empty.</h2>;
  }

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>
      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} width="80" />
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          <div>
            <button onClick={() => dispatch({ type: "DECREASE", id: item.id })}>-</button>
            <span style={{ margin: "0 1rem" }}>{item.qty}</span>
            <button onClick={() => dispatch({ type: "INCREASE", id: item.id })}>+</button>
          </div>
          <button onClick={() => dispatch({ type: "REMOVE", id: item.id })}>Remove</button>
        </div>
      ))}
      <h2 className="cart-total">Total: ${total}</h2>
    </div>
  );
}