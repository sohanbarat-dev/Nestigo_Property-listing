const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema } = require("../schema.js");
const expressError = require("../utils/expressError.js");
const Listing = require("../Models/listing.js");

const CATEGORIES = ["Beach", "Mountain", "City", "Countryside", "Desert", "Forest", "Other"];

const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new expressError(400, errMsg);
  } else {
    next();
  }
};

// Index route — with optional search & category filter
router.get(
  "/",
  wrapAsync(async (req, res, next) => {
    const { search, category } = req.query;
    let filter = {};

    if (search) {
      const regex = new RegExp(search, "i");
      filter.$or = [{ title: regex }, { location: regex }, { country: regex }];
    }
    if (category && CATEGORIES.includes(category)) {
      filter.category = category;
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs", {
      allListings,
      search: search || "",
      activeCategory: category || "",
      categories: CATEGORIES,
    });
  })
);

// New route
router.get("/new", (req, res) => {
  res.render("listings/new.ejs", { categories: CATEGORIES });
});

// Show route
router.get(
  "/:id",
  wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }
    // Compute average rating
    let avgRating = 0;
    if (listing.reviews.length > 0) {
      avgRating =
        listing.reviews.reduce((sum, r) => sum + r.rating, 0) / listing.reviews.length;
    }
    res.render("listings/show.ejs", { listing, avgRating: avgRating.toFixed(1) });
  })
);

// Create route
router.post(
  "/",
  validateListing,
  wrapAsync(async (req, res, next) => {
    const newListing = new Listing(req.body.listing);
    // Handle plain image string from new form
    if (typeof req.body.listing.image === "string") {
      newListing.image = { url: req.body.listing.image, filename: "" };
    }
    await newListing.save();
    req.flash("success", "New listing created successfully!");
    res.redirect("/listings");
  })
);

// Edit route
router.get(
  "/:id/edit",
  wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }
    res.render("listings/edit.ejs", { listing, categories: CATEGORIES });
  })
);

// Update route
router.put(
  "/:id",
  validateListing,
  wrapAsync(async (req, res, next) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
      req.flash("error", "Listing not found!");
      return res.redirect("/listings");
    }

    listing.title = req.body.listing.title;
    listing.description = req.body.listing.description;
    listing.price = req.body.listing.price;
    listing.location = req.body.listing.location;
    listing.country = req.body.listing.country;
    if (req.body.listing.category) {
      listing.category = req.body.listing.category;
    }
    if (req.body.listing.image?.url) {
      listing.image.url = req.body.listing.image.url;
    }

    await listing.save();
    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
  })
);

// Delete route
router.delete(
  "/:id",
  wrapAsync(async (req, res, next) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted successfully!");
    res.redirect("/listings");
  })
);

module.exports = router;
