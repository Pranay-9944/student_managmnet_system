import { Link } from "react-router-dom";
import "./navbar.css";   // if you have CSS

function Navbar() {
  return (
    <div className="navbar">
      <div className="logo">🎓 Student Manager</div>

      <div className="nav-links">
        <Link to="/">
          <button>Students</button>
        </Link>

        <Link to="/add">
          <button>Add Student</button>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
