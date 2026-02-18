import express from "express";
import session from "express-session";//To create Session 
import bcrypt from "bcrypt"; //For password hashing
import passport from "passport"; //for login method
import {Strategy} from "passport-local"; //for local login strategy
import pg from "pg";
import bodyParser from "body-parser"; //for getting responce as string
import env from "dotenv";


//Environment Configuration
env.config();

//Global Variables
const port=process.env.RunningPort;
const app=express();
const saltRound=Number(process.env.saltRound);

//Middleware initializer

//Session Configuration
app.use(
    session({
        secret:process.env.secret, //Encryption Kay
        resave:false,
        saveUninitialized:false,
        cookie:{
            httpOnly:true,
            secure:false,
            maxAge:1000*60*60,
        }
    })
)
import cors from "cors";

app.use(cors({
  origin: "http://localhost:5173", // React URL
  credentials: true,              // allow cookies
}));


app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static("public"));
app.use(passport.initialize());
app.use(passport.session());

//Database Configuration
const db=new pg.Client({
  user:process.env.user,
  host:process.env.host,
  database:process.env.database,
  password:process.env.password,
  port:process.env.db_port,
});
db.connect();

//Defining Routes

//Home Route
app.get("/home",(req,res)=>{
    res.json({
        message:"happy Logging",
    })
});

//register
app.post("/register",async(req,res)=>{
  try{
    if(!req.body){
      return res.status(400).json({ message: "No data received" });
    }
    const {email,password}=req.body;
    console.log(email);
    console.log(password);
    if(!email||!password){
      return res.status(500).json({message:"improper Date Received"});
    }
  }catch(err){
    return res.status(400).json({message:"Error Occured"});
  }
try{
    const CheckResult=await db.query("SELECT * FROM users WHERE email=$1",[req.body.email]);
    if(CheckResult.rows.length>0){
        return res.status(409).json({
          message:"User alrady registered",
        })
    }
    else{
       const hash = await bcrypt.hash(req.body.password, saltRound);
       await db.query("INSERT INTO users (email,password) VALUES ($1,$2) ",
  [req.body.email, hash]
);
res.status(200).json({message:"Happy Registration"});

    }
}catch(err){
    console.error(err);
    res.status(500);
}
});
//login

app.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: info?.message || "Login failed",
      });
    }

    // create session
    req.logIn(user, (err) => {
      if (err) return next(err);

      return res.json({
        success: true,
        user: {
          id: user.id,
          email: user.email,
        },
      });
    });
  })(req, res, next);
});


app.post("/logout", (req, res) => {
  req.logout(err => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }

    req.session.destroy(() => {
      res.clearCookie("connect.sid"); // important
      res.status(200).json({ message: "Logged out successfully" });
    });
  });
});


app.get("/me", (req, res) => {
  if (req.isAuthenticated()) {
    return res.json({ user: req.user });
  }
  res.status(401).json({ message: "Not authenticated" });
});


passport.use(
  new Strategy(
    {
      usernameField: "email",   
      passwordField: "password"
    },
    async (email, password, cb) => {
      try {
        const result = await db.query(
          "SELECT * FROM users WHERE email=$1",
          [email]
        );

        if (result.rows.length === 0) {
          return cb(null, false);
        }

        const user = result.rows[0];
        const valid = await bcrypt.compare(password, user.password);

        if (valid) {
          return cb(null, user);
        } else {
          return cb(null, false);
        }
      } catch (err) {
        return cb(err);
      }
    }
  )
);


passport.serializeUser((user,cb)=>{
    cb(null,user.id);
})
passport.deserializeUser(async(id,cb)=>{
    try{
        const result=await db.query("SELECT id, email FROM users WHERE id=$1",[id]);
        cb(null,result.rows[0]);
    }catch(err){
    cb(err);
    }
})

app.listen(port,()=>{
    console.log(`App is running on the port ${port}`);
});
