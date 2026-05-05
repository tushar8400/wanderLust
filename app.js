if(process.env.NODE_ENV!="production"){
    require("dotenv").config  ();
}

const express = require("express");
const app = express();
const port = 3000;
const mongoose = require("mongoose");
const listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema } = require("./schema.js");
const Review = require("./models/review.js");
const { reviewSchema } = require("./schema.js");
//authentication requirements
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const session = require("express-session");
const MongoStore = require("connect-mongo").default; 
const flash = require("connect-flash");

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const review = require("./models/review.js");
const { register } = require("module");


// const mongo_url = "mongodb://127.0.0.1:27017/wanderLust";
const dbUrl = process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("connection is successfully established");
    })
    .catch((err) => {
        console.log(err);
    })

async function main() {
    await mongoose.connect(dbUrl);
};
console.log("👉", process.env.ATLASDB_URL);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "public")));


const store = MongoStore.create({
    mongoUrl : dbUrl,
    crypto:{
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", () => {
    console.log("Error", err);
});

//session
const sessionOption = {
    store,
    secret: process.env.SECRET, 
     resave: false,
     saveUninitialized: true,
     cookie: {
        expires: Date.now()+ 7*24*60*60*1000 ,
        maxAge :  7*24*60*60*1000,
        httpOnly : true
     }
};

app.use(session(sessionOption));
app.use(flash());

//authentication 
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//flash
app.use((req, res , next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user; 
    next();
});
// const validateListing = (req, res, next) => {
//     const { error } = listingSchema.validate(req.body);

//     if (error) {
//         let errMsg = error.details.map(el => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     }

//     next();
// };

//Reviewing validation
// const validateReview = (req, res, next) => {
//     const { error } = reviewSchema.validate(req.body);

//     if (error) {
//         let errMsg = error.details.map(el => el.message).join(",");
//         throw new ExpressError(400, errMsg);
//     }

//     next();
// };

app.use("/listing", listingsRouter);
app.use("/listing/:id/reviews", reviewsRouter);
app.use("/", userRouter);


// app.get("/registerUser", async(req, res )=> {
//     let fakeUser = new User({
//         email : "student@gmail.com",
//         username: "delta"
//     });
//     let newUser = await User.register(fakeUser, "helloworld");
//     res.send(newUser);
// });

// app.use((req, res, next) => {
//     next(new ExpressError(404, "Page Not Found"));
// });


app.use((err, req, res, next) => {
    let { statusCode = 500, message = "something went wrong!" } = err;
    //res.status(statusCode).send(message);
    res.render("error.ejs", { message });
});

app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(port, () => {
    console.log(`app is listening on port${port}`);
});
