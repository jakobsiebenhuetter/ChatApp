const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const dotenv = require('dotenv').config();

passport.use(
    new GoogleStrategy({
    callbackURL: process.env.CALLBACK_URL,
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET
},

(accessToken, refreshToken, profile, done) => {
      console.log("Google strategy callback function called");
      console.log(profile);
      done(null, profile)
    })
);

passport.serializeUser((user, done) => {
    console.log("Serialize user called with user:", user);
    done(null, user.id);
})

passport.deserializeUser((id, done) => {
    console.log("Deserialize user called with id:", id);
    done(null, {name: "Test User"});
})

module.exports = passport;