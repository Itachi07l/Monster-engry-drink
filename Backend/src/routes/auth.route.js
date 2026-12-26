const express=require('express');
const router=express.Router();
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });
const authcontroller=require('../controllers/auth.controller');
const authMiddleware=require('../middlewares/auth.middleware');
const productcontroller=require('../controllers/product.controller');
const passport = require('passport');


router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback',passport.authenticate('google', { session: false }), authcontroller.googleAuth);
router.post('/register',authcontroller.registerUser);
router.post('/login',authcontroller.loginUser);
// router.get('/me',authcontroller.authUser);
router.get('/products',productcontroller.getProducts);
router.get('/products/:slug',productcontroller.getProductsFilteredBySlug);
router.get('/profile',authMiddleware.authUser,authcontroller.Profile);
router.post('/profile',authMiddleware.authUser,authcontroller.CreateProfile);
router.post('/UpdateProfile',authMiddleware.authUser,authcontroller.UpdateProfile);
// router.put('/UpdateProfile',authMiddleware.authUser,authcontroller.UpdateProfile);
router.post('/addtocart',authMiddleware.authUser,authcontroller.addtocart);
router.get('/addtocart',authMiddleware.authUser,authcontroller.getaddtocart);
router.delete('/addtocart/:cartName',authMiddleware.authUser,authcontroller.deleteaddtocart);
router.get('/order',authMiddleware.authUser,authcontroller.myorder);
router.post('/order',authMiddleware.authUser,authcontroller.order);

router.post('/contact',authcontroller.contactUser);
router.post("/create-member",authMiddleware.authUser,authcontroller.createMemberShip);
router.post("/hiring",upload.single("image"),authMiddleware.authUser, authcontroller.hiring);
router.post("/custom",authMiddleware.authUser,upload.single("file"), authcontroller.customTshirt);
router.post("/getcustom",authMiddleware.authUser,upload.single("file"), authcontroller.getcustomTshirt);

module.exports=router;