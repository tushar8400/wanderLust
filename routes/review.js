const express = require("express");
const router = express.Router({mergeParams: true});

const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { listingSchema } = require("../schema.js");
const Review = require("../models/review.js");
const { reviewSchema } = require("../schema.js");
const listing = require("../models/listing.js");
const { isloggedIn  } = require("../middleware.js");

const ControllerReview = require("../controller/review.js");

//Reviews 
// Post Routes
router.post("/", isloggedIn ,wrapAsync(ControllerReview.reviewPost));

//review  delete route
router.delete("/:reviewId", wrapAsync(ControllerReview.destroy));


module.exports = router;