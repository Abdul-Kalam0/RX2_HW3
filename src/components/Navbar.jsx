import { Link } from "react-router-dom";

export const Navbar = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/inventory">Inventory</Link>
          </li>
          <li>
            <Link to="/removed-items">Removed Item</Link>
          </li>
          <li>
            <Link to="/remaining-items">Remaining Item</Link>
          </li>
        </ul>
      </nav>
    </>
  );
};
