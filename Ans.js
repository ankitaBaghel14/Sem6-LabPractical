const express= require("express");
const session =require("express-session");

const app = express();


app.use(express.json());


app.use(
  session({
    secret: "myKey",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } 
  })
);


const user = {
  username: "admin",
  password: "1234"
};


function isAuth(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.status(401).send("Please login");
  }
}


app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === user.username && password === user.password) {
    req.session.user = username; 
    res.send("Login Successful");
  } else {
    res.status(401).send("Invalid Credentials");
  }
});.



app.get("/dashboard", isAuth, (req, res) => {
  res.send(`Welcome ${req.session.user} to dashboard`);
});

app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send("Not logging out");
    }
    res.send("Logged out successfully");
  });
});


app.listen(3000, () => {
  console.log(`Server running on Port 30000`);
});