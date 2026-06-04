import { LogOut, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("miniShopToken");

  function logout() {
    localStorage.removeItem("miniShopToken");
    localStorage.removeItem("miniShopUser");
    navigate("/");
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <span className="brand-mark">
          <ShoppingBag size={19} />
        </span>
        Mini Shop
      </Link>

      <nav className="nav-actions" aria-label="Main navigation">
        <Link className="nav-link" to="/">
          Home
        </Link>
        {token ? (
          <>
            <Link className="nav-button primary" to="/dashboard">
              Dashboard
            </Link>
            <button className="icon-button" onClick={logout} title="Log out" type="button">
              <LogOut size={18} />
            </button>
          </>
        ) : (
          <>
            <Link className="nav-button" to="/login?mode=login">
              Login
            </Link>
            <Link className="nav-button primary" to="/login?mode=signup">
              Sign up
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
