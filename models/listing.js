const mongoose = require("mongoose");
const { type } = require("node:os");
const Review = require("./review.js");
const { string } = require("joi");


const listingSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: String,
    image: {
        url: String,
        filename: String
    },
    price: String,
    location: String,
    country: String,
    reviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"

    },
    geometry: {
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    }
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});



const listing = mongoose.model("listing", listingSchema);

module.exports = listing;