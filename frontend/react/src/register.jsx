import { useEffect, useState } from "react";
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import axios from "axios";
import {useNavigate} from "react-router-dom";

function Register(){
    const navigate=useNavigate("");
    const [email,setemail]=useState("");
    const [password, setpassword]=useState("");
    const [confirm_password, setconfirm_password]=useState("");
    const [error,setError]=useState("");
    const [message,setmessage]=useState("");
    const handleSubmit=async(e)=>{
        e.preventDefault();
        if(password!=confirm_password){
            setmessage("pass not match");
            return;
        }
        setmessage("");
        try{
        const submit=await axios.post("http://localhost:5000/register",{
            email:email,
            password:password,
        },{withCredentials:true})
         console.log(submit.message);
         if(submit.status===200){
          setmessage("Congratulation, You have been Registered");
          navigate("/login");
         }
         else{
          setmessage(submit.message);
         }
        }catch(err){
            console.error(err.response? err.data:err.message);
        }
    };

    return (
  <div className="stars">
    <div className="cloud-frame lumee-center">
      <form onSubmit={handleSubmit} className="lumee-card lumee-float">

        <h1 className="lumee-title">Create Account</h1>
        <p className="lumee-subtitle">Join Lumee and watch together</p>

        <input
          type="email"
          className="lumee-input"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />

        <input
          type="password"
          className="lumee-input"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />
        <input
          type="password"
          className="lumee-input"
          placeholder="Confirm your password"
          value={confirm_password}
          //message={message}
          onChange={(e) => setconfirm_password(e.target.value)}
          autoComplete="new-password"
        />
        <p>{message}</p>
        <button type="submit" className="lumee-btn">
          Register
        </button>
        <div className="auth-switch">
             <p className="lumee-subtitle">Alrady Have an Account<a 
            type="button"
            className="create_one"
            onClick={() => navigate("/login")}> <b>Sign in</b></a> </p>
        </div>
      </form>
    </div>
  </div>
);

}
export default Register;