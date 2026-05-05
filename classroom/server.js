const express = require("express");
const { doesNotMatch } = require("node:assert");
const app = express();
const port = 8080;
const session = require("express-session");
const flash = require("connect-flash");
app.use(flash());
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



const sessionOption =({
     secret: "mysupersecretstring", 
     resave: false,
     saveUninitialized: true 
    }
);


app.use(session(sessionOption));

app.use((req , res , next) => {
       res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("errorMsg");
    next();
});


app.get("/register", (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;
    if(name ==="anonymous"){
        req.flash("errorMsg", "user not register successfully");
    }
    else{
        req.flash("success", "user signed successfully");
    }
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    res.render("page.ejs", {name: req.session.name});
});


// app.get("/reqcount", (req, res) => {
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count = 1;
//     }
//      res.send(`req session is ${req.session.count} times `);
// });

// app.get("/test", (req, res) => {
//     res.send("test successful");
// });

app.listen(port, () => {
    console.log(`app is listining on Port ${port}`);
});