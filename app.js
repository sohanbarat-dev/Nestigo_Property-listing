const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const flash = require("connect-flash");
const expressError = require("./utils/expressError.js");

const listings = require("./routes/listing.js");
const reviews = require("./routes/review.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

// Session & Flash
const sessionOptions = {
  secret: "nestigo-secret-key",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
  },
};
app.use(session(sessionOptions));
app.use(flash());

// Make flash messages available in all views
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

const mongo_URL = "mongodb://127.0.0.1:27017/Nestigo";

main()
  .then(() => { console.log("connected to db."); })
  .catch((err) => { console.log(err); });

async function main() {
  await mongoose.connect(mongo_URL);
}

// Root redirect to listings
app.get("/", (req, res) => {
  res.redirect("/listings");
});

// Routes
app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);

// 404 handler
app.all("*", (req, res, next) => {
  next(new expressError(404, "Page Not Found!"));
});

// Error handler
app.use((err, req, res, next) => {
  let { statuscode = 500, message = "Something Went Wrong!" } = err;
  res.status(statuscode).render("error.ejs", { err });
});

app.listen(8080, () => {
  console.log("Server is running on port 8080");
});
