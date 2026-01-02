import { Link } from "react-router-dom";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <ul className="nav-list">
        <li>
          <Link to="/">Shop</Link>
        </li>
        <li>
          <Link to="/cart">Cart</Link>
        </li>
        <li>
          <Link to="/checkout">Checkout</Link>
        </li>
      </ul>
    </header>
  );
}

export default Header;
