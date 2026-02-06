import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import ProductDetails from "./Pages/ProductDetails";
import { CartProvider } from "./context/CartContext";
import Navbar from "./Navbar"; 
import ProductsPage from "./Pages/ProductsPage";

export default function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/products/:category" element={<ProductsPage />} />
      </Routes>
    </CartProvider>
  );
}