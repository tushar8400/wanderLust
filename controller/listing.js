const listing = require("../models/listing.js");
const NodeGeocoder = require('node-geocoder');

const geocoder = NodeGeocoder({
    provider: 'openstreetmap'
});

module.exports.index = async (req, res) => {
    const allListing = await listing.find({});
    res.render("listings/index", { allListing });
}


module.exports.renderNewForm = (req, res) => {
    res.render("listings/new");
};

module.exports.show = async (req, res) => {
    let { id } = req.params;
    const listings = await listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
            }
        }).populate("owner");
    res.render("listings/show", { listings });
    // console.log(listings);
};


module.exports.create = async (req, res, next) => {
    let geoResponse = await geocoder.geocode(req.body.listing.location);

    if (!geoResponse.length) {
        req.flash("error", "Location not found");
        return res.redirect("/listing/new");
    }


    let url = req.file.path;
    let filename = req.file.filename;
    const newListing = new listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    newListing.geometry = {
        type: "Point",
        coordinates: [geoResponse[0].longitude, geoResponse[0].latitude]
    };


    await newListing.save();
    // console.log(newListing);
    req.flash("success", "successfully new list created");
    res.redirect("/listing");
}



module.exports.edit = async (req, res) => {
    let { id } = req.params;
    const listings = await listing.findById(id);
    let originalImageUrl = listings.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250,blur_300");
    res.render("listings/edit.ejs", { listings, originalImageUrl });
};

module.exports.update = async (req, res) => {
    let { id } = req.params;
    let listings = await listing.findByIdAndUpdate(id, req.body.listings, { runValidators: true });
    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listings.image = { url, filename };
        await listings.save();
    }
    if (!listings) {
        req.flash("error", "Listing you requested for does not exist!");
        redirect('/listing');
    }
    res.redirect(`/listing/${id}`);
};

module.exports.destroy = async (req, res) => {
    let { id } = req.params;
    const deleteListing = await listing.findByIdAndDelete(id);
    console.log(deleteListing);
    req.flash("success", "Listing Deleted");
    res.redirect("/listing");
};