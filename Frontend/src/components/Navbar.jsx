import React, {
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/PredictiX_main_logo.jpg";
import { UserContext } from "../context/UserContext";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Navbar() {
  const { userInfo, setUserInfo } = useContext(UserContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const toastTimerRef = useRef(null);

  const API_BASE = "http://localhost:8080/api/v1/users";

  const fetchProfile = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/profile`, {
        method: "GET",
        credentials: "include",
      });

      if (!res.ok) {
        setUserInfo(null);
        return;
      }

      const json = await res.json();
      if (json?.success) setUserInfo(json);
      else setUserInfo(null);
    } catch (err) {
      console.error("Profile error:", err);
      setUserInfo(null);
    }
  }, [API_BASE, setUserInfo]);

  useEffect(() => {
    fetchProfile();

    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, [fetchProfile]);

  const logout = async () => {
    try {
      const res = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        toast.error("Logout failed");
        return;
      }

      setUserInfo(null);
      toast.success("Logged out!", { autoClose: 1500 });

      toastTimerRef.current = setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch (err) {
      console.error("Logout error:", err);
      toast.error("Logout failed");
    } finally {
      setMenuOpen(false);
    }
  };

  const isLoggedIn = Boolean(userInfo?.data?.username);

  const handleNavClick = (to) => {
    navigate(to);
    setMenuOpen(false);
  };

  const linkClassName = ({ isActive }) =>
    "nav__link" + (isActive ? " nav__link--active" : "");

  return (
    <header className="nav">
      <ToastContainer />
      <div className="nav__inner">
        {/* Logo */}
        <button
          className="nav__logo"
          onClick={() => handleNavClick("/")}
          aria-label="Go to home"
        >
          <img src={logo} alt="PredictiX logo" />
          <span className="nav__logo-text">SmartMed</span>
        </button>

        {/* Links */}
        <nav
          className={`nav__links ${
            menuOpen ? "nav__links--open" : ""
          }`}
        >
          <NavLink
            to="/"
            className={linkClassName}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/predictors"
            className={linkClassName}
            onClick={() => setMenuOpen(false)}
          >
            Predictors
          </NavLink>
          <NavLink
            to="/about"
            className={linkClassName}
            onClick={() => setMenuOpen(false)}
          >
            About us
          </NavLink>

          {isLoggedIn ? (
            <div className="nav__auth">
              <span className="nav__welcome">
                Hello,&nbsp;
                <b>{userInfo.data.username}</b>
              </span>
              <button
                onClick={logout}
                className="nav__btn nav__btn--outline"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="nav__auth">
              <NavLink
                to="/login"
                className="nav__btn nav__btn--ghost"
                onClick={() => setMenuOpen(false)}
              >
                Log In
              </NavLink>
              <NavLink
                to="/signup"
                className="nav__btn nav__btn--primary"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </NavLink>
            </div>
          )}
        </nav>

        {/* Mobile toggle */}
        <button
          className="nav__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
