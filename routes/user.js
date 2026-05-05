const express = require("express");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const router = express.Router();

const controllerUser = require("../controller/user.js");

router.get("/signup", controllerUser.renderSignUpPage);

router.post("/signup",controllerUser.signUp);


router.get("/login" ,controllerUser.renderLoginPage);

router.post('/login', saveRedirectUrl,
  passport.authenticate('local', { failureRedirect: '/login', failureFlash: true}),
controllerUser.login);


router.get("/logout", controllerUser.logOut);


module.exports = router;