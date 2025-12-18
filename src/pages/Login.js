import React, { useState } from "react";
import API from "../utils/api";
import { useNavigate } from "react-router-dom";
//import "./App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password: pwd });

      if (res.data.token) {
        // Store token in localStorage
        localStorage.setItem("token", res.data.token);

        // Navigate to home
        nav("/home");
      } else {
        alert("Login failed: token not received");
      }
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={submit} className="card-form">
        <h3>Login</h3>
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          required
          type="password"
          placeholder="Password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
        />
        <button type="submit">Login</button>

        <p style={{ marginTop: "10px" }}>
          Don't have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => nav("/register")}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  );
}
