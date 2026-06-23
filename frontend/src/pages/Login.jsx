import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3005/user/login",
        loginData
      );

      if (
        res.data.msg === "User not found" ||
        res.data.msg === "Wrong Password"
      ) {
        alert(res.data.msg);
        return;
      }

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful");

      navigate("/home");
    } catch (err) {
      console.log(err);
      alert("Login Failed");
    }
  };

  return (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{
      minHeight: "100vh",
      background:
        "linear-gradient(135deg,#fff5f8,#ffe8f2)",
    }}
  >
    <div
      className="card shadow-lg border-0"
      style={{
        width: "450px",
        borderRadius: "25px",
        overflow: "hidden",
      }}
    >
      <img
        src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
        alt="Beauty"
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",
        }}
      />

      <div className="p-4">

        <h1
          className="text-center mb-4"
          style={{
            color: "#d977a9",
            fontWeight: "700",
          }}
        >
          GlowNest
        </h1>

        <input
          className="form-control mb-3"
          name="email"
          type="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <input
          className="form-control mb-4"
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button
          className="btn w-100 mb-3"
          style={{
            background: "#d977a9",
            color: "white",
            borderRadius: "30px",
            padding: "12px",
          }}
          onClick={login}
        >
          Login
        </button>

        <button
          className="btn btn-outline-secondary w-100"
          style={{
            borderRadius: "30px",
            padding: "12px",
          }}
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

      </div>
    </div>
  </div>
);
}

export default Login;