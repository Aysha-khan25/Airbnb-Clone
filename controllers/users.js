const User = require("../models/user");

// ================= SIGNUP FORM =================
module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

// ================= SIGNUP =================
module.exports.signup = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // ✅ basic validation
    if (!username || !email || !password) {
      req.flash("error", "All fields are required!");
      return res.redirect("/signup");
    }

    const newUser = new User({ email, username });

    const registeredUser = await User.register(newUser, password);

    // ✅ auto login
    req.login(registeredUser, (err) => {
      if (err) return next(err);

      req.flash("success", "Welcome to Airbnb!");
      res.redirect("/listings");
    });

  } catch (e) {
    // ✅ better error handling
    if (e.code === 11000) {
      req.flash("error", "Email already exists!");
    } else {
      req.flash("error", e.message);
    }
    res.redirect("/signup");
  }
};

// ================= LOGIN FORM =================
module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

// ================= LOGIN =================
module.exports.login = async (req, res) => {
  req.flash("success", "Welcome back!");

  const redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

// ================= LOGOUT =================
module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);

    req.flash("success", "Logged out successfully!");
    res.redirect("/listings");
  });
};