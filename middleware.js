const listing = require("./models/listing.js");
const { listingSchema } = require("./schema.js");

module.exports.isloggedIn = (req, res , next) => {
     if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "you must to login for creating new list");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res , next) => {
    if(req.session.redirectUrl) {
         res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}   


module.exports.isOwner = async (req , res, next)=> {
    let { id } = req.params;
    let listings = await listing.findById(id);
    if(!listings.owner.equals(res.locals.currUser._id)){
        req.flash("error", "You don't have permission to changed it");
        return res.redirect(`/listing/${id}`);
    }
    next();
}

module.exports.validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map(el => el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    next();
};