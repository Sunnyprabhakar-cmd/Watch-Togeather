import { useEffect, useState } from "react";
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './index.css';

function Login(){
  const navigate = useNavigate(); 
  const [email,setemail]=useState("");
  const [password,setpassword]=useState("");
  const [message,setmessage]=useState("");
  
  const handleSubmit = async(e)=>{
    e.preventDefault();
  try{
    const cred=await axios.post("http://localhost:5000/login",{
      email,
      password
    },{ withCredentials: true })
    if (cred.data.success) {
        navigate("/home",{replace:true}); 
      }
  }catch(err){
    console.error(err);
  }
}  
return (
  <div className="stars">
    <div className="cloud-frame lumee-center">
      <form onSubmit={handleSubmit} className="lumee-card lumee-float  ">

        <h1 className="lumee-title">Welcome to Lumee</h1>
        <p className="lumee-subtitle">Watch moments together</p>

        <input
          type="email"
          className="lumee-input"
          placeholder="Enter your email"
          value={email}
          name="email"
          onChange={(e) => setemail(e.target.value)}
        />

        <input
          type="password"
          className="lumee-input"
          placeholder="Enter your password"
          value={password}
          name="password"
          onChange={(e) => setpassword(e.target.value)}
        />

        <button type="submit" className="lumee-btn">
          Sign In
        </button>

        <div className="auth-switch">
          <p className="lumee-subtitle">
            Don't have an account?
          <a
            type="button"
            className="create_one"
            onClick={() => navigate("/register")}
          >
             <b>Create one</b>
          </a>
          </p>
        </div>

      </form>
    </div>
  </div>
);
}
export default Login;