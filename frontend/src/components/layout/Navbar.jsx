import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        gap: "20px",
        padding: "15px",
        background: "#1976d2",
      }}
    >
      <Link style={{ color: "white" }} to="/">
        Home
      </Link>

      <Link style={{ color: "white" }} to="/search">
        Search
      </Link>

      <Link style={{ color: "white" }} to="/login">
        Login
      </Link>

      <Link style={{ color: "white" }} to="/register">
        Register
      </Link>
    </nav>
  );
}

export default Navbar;