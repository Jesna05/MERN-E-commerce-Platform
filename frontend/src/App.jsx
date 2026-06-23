import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AddProduct from "./pages/AddProduct";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import UpdateProduct from "./pages/UpdateProduct";
import Users from "./pages/Users";

import "bootstrap/dist/css/bootstrap.min.css";

function Navbar() {
  const user =
  JSON.parse(localStorage.getItem("user"));

const cart = user
  ? JSON.parse(
      localStorage.getItem(
        `cart_${user.email}`
      )
    ) || []
  : [];

const cartCount = cart.reduce(
  (total, item) =>
    total + item.quantity,
  0
);
  const location = useLocation();

  // Hide navbar on Login and Register pages
  if (
    location.pathname === "/" ||
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return null;
  }

  return (
    <nav
  className="navbar navbar-expand-lg"
  style={{
    background: "rgba(255,255,255,0.9)",
    backdropFilter: "blur(10px)",
    boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
  }}
>
  <div className="container">

    <Link
      className="navbar-brand fw-bold"
      to="/home"
      style={{
        color:"#d977a9",
        fontSize:"1.8rem"
      }}
    >
      🌸 GlowNest
    </Link>

    <div className="navbar-nav ms-auto align-items-center">

      <Link
        className="nav-link"
        to="/home"
      >
        Home
      </Link>

      <Link
        className="nav-link"
        to="/products"
      >
        Products
      </Link>

      <Link
        className="nav-link"
        to="/addproduct"
      >
        Add Product
      </Link>

      <Link
        className="nav-link"
        to="/profile"
      >
        Profile
      </Link>

      <Link
        className="nav-link"
        to="/users"
      >
        Users
      </Link>

      <Link
        className="nav-link"
        to="/cart"
      >
        🛒 {cartCount}
      </Link>

      <button
        className="btn ms-3"
        style={{
          background:"#d977a9",
          color:"white",
          border:"none"
        }}
        onClick={()=>{
          localStorage.removeItem("user");
          localStorage.removeItem("token");
          window.location.href="/";
        }}
      >
        Logout
      </button>

    </div>
  </div>
</nav>
  );
}

function App() {
  return (
    <Router>

      <Navbar />

      <Routes>

        {/* Login & Register */}
        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Home */}
        <Route
          path="/home"
          element={<Home />}
        />

        {/* Products */}
        <Route
          path="/products"
          element={<Products />}
        />

        <Route
          path="/products/:category"
          element={<Products />}
        />

        <Route
          path="/product/:slug"
          element={<ProductDetails />}
        />

        {/* Add Product */}
        <Route
          path="/addproduct"
          element={<AddProduct />}
        />

        {/* Update Product */}
        <Route
          path="/update-product/:slug"
          element={<UpdateProduct />}
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={<Cart />}
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
  path="/users"
  element={<Users />}
/>

      </Routes>

    </Router>
  );
}

export default App;