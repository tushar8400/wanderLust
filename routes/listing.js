const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const listing = require("../models/listing.js");
const { x } = require("joi");
const { isloggedIn, isOwner, validateListing } = require("../middleware.js");
const { populate } = require("../models/user.js");

const controllerListing = require("../controller/listing.js");
const multer = require("multer");
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});


router.route("/")
    .get(controllerListing.index)
    .post(validateListing, isloggedIn , upload.single("listing[image]"), wrapAsync(controllerListing.create))
    // .post(upload.single("listing[image]"), (req , res ) => {
    //       res.send(req.file)
    // });

// get router
// router.get("/", controllerListing.index);

// new router
router.get("/new", isloggedIn, controllerListing.renderNewForm);



// show router 
router.get("/:id", wrapAsync(controllerListing.show));
    
// create router
// router.post("/", validateListing, wrapAsync(controllerListing.create));


// edit route
router.get("/:id/edit", isloggedIn, isOwner, wrapAsync(controllerListing.edit));


//  Update route
router.put("/:id", isloggedIn, isOwner, validateListing, upload.single("listing[image]"), wrapAsync(controllerListing.update));


// delete route
router.delete("/:id/delete", isloggedIn, isOwner, wrapAsync(controllerListing.destroy));

module.exports = router; 