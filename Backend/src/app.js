const express = require('express');
const app = express();
const connectDB=require('./db/db');
const cors=require('cors');
const authRouter=require('./routes/auth.route');
const cookieParser = require('cookie-parser');
const paymentroute = require('./routes/payment.route');
const passport = require('passport');
const jwt = require('jsonwebtoken');
const { Strategy: GoogleStrategy } = require('passport-google-oauth20');


connectDB();
app.use(cookieParser());
app.use(cors({
    origin: 'https://monster-engry-drink-1.onrender.com',
    credentials: true,
    allowedHeaders: ["token","Authorization","content-type"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback',
}, (accessToken, refreshToken, profile, done) => {
  // Here, you would typically find or create a user in your database
  // For this example, we'll just return the profile
  return done(null, profile);
}));
app.use((req, res, next) => {
  console.log("➡️ Incoming:", req.method, req.url);
  next();
});



/*Using Routes */
app.use('/auth',authRouter);
app.use('/membership',authRouter);
app.use('/payments', paymentroute);



module.exports = app
