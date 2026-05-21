const Listing = require("../models/listing");
const Review = require("../models/review");
const { isLoggedIn, isReviewAuthor } = require("../middleware.js");

// ================= CREATE REVIEW =================
module.exports.createReview = async (req, res) => {
  const { id } = req.params;

  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  const newReview = new Review(req.body.review);
  newReview.author = req.user._id;

  // ✅ Save review first
  await newReview.save();

  // ✅ Then push into listing
  listing.reviews.push(newReview._id);
  await listing.save();

  req.flash("success", "New Review Created!");
  res.redirect(`/listings/${id}`);
};

// ================= DELETE REVIEW =================
module.exports.destroyReview = async (req, res) => {
  const { id, reviewId } = req.params;

  const listing = await Listing.findById(id);
  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  // ✅ Pull review reference
  await Listing.findByIdAndUpdate(id, {
    $pull: { reviews: reviewId },
  });

  // ✅ Delete review
  const deletedReview = await Review.findByIdAndDelete(reviewId);

  if (!deletedReview) {
    req.flash("error", "Review not found!");
    return res.redirect(`/listings/${id}`);
  }

  req.flash("success", "Review Deleted!");
  res.redirect(`/listings/${id}`);


;
};