import React from "react";
import game_icon from "./assets/game_icon.png";
import live_icon from "./assets/live_icon.jpeg";
import video_icon from "./assets/video_icon.jpeg";
const used_images ={
    game_icon:game_icon,
    live_icon:live_icon,
    video_icon:video_icon,
}
function Option(){
   return (
  <div className="option-list">

    <div className="option-card">
      <img src={used_images.video_icon} className="option-icon" />
      <h4>Video</h4>
    </div>

    <div className="option-card">
      <img src={used_images.game_icon} className="option-icon" />
      <h4>Game</h4>
    </div>

    <div className="option-card">
      <img src={used_images.live_icon} className="option-icon" />
      <h4>Live Stream</h4>
    </div>

  </div>
);

}
export default Option;