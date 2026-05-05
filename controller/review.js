const { listingSchema } = require("../schema.js");
const Review = require("../models/review.js");
const { reviewSchema } = require("../schema.js");
const listing = require("../models/listing.js");

module.exports.reviewPost = async (req, res) => {
    let list = await listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
     newReview.author = req.user._id;
    list.reviews.push(newReview);

    await newReview.save();
    await list.save();  

    console.log("working review section");

    res.redirect(`/listing/${req.params.id}`);
};

module.exports.destroy = async(req, res) => {
  
        let { id , reviewId} = req.params;
        await listing.findByIdAndUpdate(id , {$pull: {reviews: reviewId}});

        await Review.findByIdAndDelete(reviewId);
        res.redirect(`/listing/${id}`);
};