
import React from "react";
import { useNavigate } from "react-router-dom";
import { Route,Routes } from "react-router-dom";
import logo from "./assets/logo.png"

function Home_page(){
    const navigate=useNavigate();
    return (
  <div className="stars">
    <div className="lumee-card landing-card">

      <img src={logo} alt="Lumee logo" className="landing-logo" />

      <h1 className="lumee-title">Welcome to Lumee</h1>
      <p className="lumee-subtitle">
        Watch moments together 🌙
      </p>

      <div className="landing-actions">
        <button className="lumee-btn" onClick={() => navigate("/login")}>
          Login
        </button>

        <button className="lumee-btn secondary" onClick={() => navigate("/register")}>
          Register
        </button>
      </div>

    </div>
  </div>
);

}
export default Home_page;
