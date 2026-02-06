import { useParams, Link } from "react-router-dom";
import { products } from "./Home";
import { useCart } from "../context/CartContext";

export default function ProductsPage() {
  const { category } = useParams();
  const { dispatch } = useCart();

  const filtered = products.filter(
    p => p.category && p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div>
      <h2>{category} Products</h2>
      <div className="products">
        {filtered.length > 0 ? (
          filtered.map(p => (
            <div key={p.id} className="product-card">
              <img src={p.image} alt={p.name} />
              <h3>
               <Link to={`/product/${p.id}`}>{p.name}</Link>
              </h3>
              <p>${p.price}</p>
              <button onClick={() => dispatch({ type: "ADD", product: p })}>
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
}