import Header from "../components/Header";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import { useState } from "react";
function AppRoutes() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  return (
    <>
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<Shop addToCart={addToCart} />}></Route>
          <Route path="/cart" element={<Cart cartItems={cartItems} />}></Route>
          <Route
            path="/checkout"
            element={<Checkout cartItems={cartItems} />}
          ></Route>
        </Routes>
      </Router>
    </>
  );
}
export default AppRoutes;
