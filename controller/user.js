const User = require("../models/user.js");


module.exports.renderSignUpPage = (req, res) => {
     res.render("users/signup");
};


module.exports.signUp =  async (req, res) => {
     try {
          let { username, email, password } = req.body;
          const newUser = new User({ email, username });
          const registerUser = await User.register(newUser, password);
          console.log(registerUser);
          req.login(registerUser, (err) => {
             if(err) {
                return next(err);
             }
             req.flash("success", "Welcome To WanderLust");
             res.redirect("/listing");
          });
     } catch (e) {
          req.flash("error", e.message);
          res.redirect("/signup");
     }
};


module.exports.renderLoginPage =  (req, res) => {
     res.render("users/login");
};

module.exports.login = async(req, res)=> {
     req.flash("success",  "successfully login on wanderlust");
     let Redirect = res.locals.redirectUrl   || "/listing";
     res.redirect(Redirect);
};

module.exports.logOut = (req, res, next)=> {
     req.logOut((err)=> {
          if(err) {
               next(err);
          }
               req.flash("success", "you are logged out ");
               res.redirect("/listing");
     });
};