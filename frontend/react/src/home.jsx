import React from "react";
import user_img from "./assets/user_icon.jpeg";
import { useState } from "react";
import Option from "./option";
import Active_members from "./active_members";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Room from "./room"
const result="";
function Home(){
    const navigate=useNavigate();
    const [open,setopen]=useState(false);
    const [logout,setlogout]=useState(false);
    async function get_info(){
     const result=await axios.get("http://localhost:5000/rating",
        {rating,info})
    }
    return (
  <div className="dashboard">

    {/* Top bar */}
    <div className="dashboard-top">
      <h4>Today's Rating {result.rating}</h4>

      <div className="user-box">
        <img
          src={user_img}
          className="user-avatar"
          onClick={() => setopen(!open)}
        />
        {open && (
          <div className="user-info">
          <p><strong>Email:</strong> {result.email}</p>
          <button onClick={async () => {
            try {
              const res = await axios.post("http://localhost:5000/logout",{},{ withCredentials: true }
          );

          if (res.status === 200) {
            navigate("/login");
          }
        } catch (err) {
          console.error("Logout failed", err);
        }
      }}
    >
      Log Out
    </button>
  </div>
)}

      </div>
    </div>

    {/* Main layout */}
    <div className="dashboard-body">

      <div className="dashboard-left">
        <Room />
      </div>

      <div className="dashboard-right">
        <h3>Active Members</h3>
        <Active_members />
      </div>

    </div>

  </div>
);

}
export default Home;