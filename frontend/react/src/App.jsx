import { useEffect, useState } from "react";
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import { Routes, Route } from "react-router-dom";
import './App.css';
import axios from "axios";
import Login from "./login";
import Register from "./register";
import Home from "./home";
import PrivateRoute from "./privateRoute";
import Home_page from "./home_page";

function App() {
  return (
     <Routes>
      <Route path="/" element={<Home_page />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
    </Routes>
  )
};

export default App;
