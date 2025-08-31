import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const auth = getAuth();

  // ✅ Watch Firebase Auth State
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, [auth]);

  // ✅ Update cart badge
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cart-updated", updateCartCount);
    return () => window.removeEventListener("cart-updated", updateCartCount);
  }, []);

  // ✅ Logout with Firebase
  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.clear();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav className="navbar">
      {/* 🪴 Brand */}
      <div className="navbar-left" onClick={() => navigate("/")}>
        🪴 Soil Farming Agent
      </div>
      {/* 🍔 Hamburger (visible only on small screens) */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
      {/* 🔗 Right Side */}
      <div className={`navbar-right ${menuOpen ? "open" : ""}`}>
        {user ? (
          <>
            {/* 👤 Username */}
            <span
              className="username clickable"
              onClick={() => {
                navigate("/profile");
                setMenuOpen(false);
              }}
              title="View Profile"
            >
              👤 {user.displayName || user.email}
            </span>

            {/* 🚪 Logout */}
            <button
              className="logout-button"
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
            >
              🚪 Logout
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                navigate("/login");
                setMenuOpen(false);
              }}
              className="btn login"
            >
              Login
            </button>
            <button
              onClick={() => {
                navigate("/register");
                setMenuOpen(false);
              }}
              className="btn register"
            >
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
