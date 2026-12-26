const usermodels = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Contact = require('../models/contact.model');
const uploadFile = require('../services/stroage.service');
const { v4: uuidv4 } = require('uuid');
const ProfileModel = require('../models/profile.model');
const OrderModel = require('../models/order.models');
const customModels = require('../models/custom.model');
const CartModel = require('../models/addtocart.model');
const { get } = require('../routes/auth.route');
const sendEmail = require('../services/email');

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // 2. Check existing user
        const existingUser = await usermodels.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists"
            });
        }

        // 3. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Create user (lowercase create)
        const user = await usermodels.create({
            username,
            email,
            password: hashedPassword
        });

        // 5. Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // 6. Set HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        await sendEmail(user.email, "Welcome to Our App", "Thank you for signing up! We're excited to have you on board.");

        // 7. Send response
        return res.status(201).json({
            message: "User created successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Signup Error:", error);

        return res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
}

async function authUser(req, res) {
    try {
        const user = await usermodels.findById(req.user.id).select("-password");
        console.log("Authenticated user:", user);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
}

async function googleAuth(req, res) {
    try {

        //res.json({ token ,id:req.user.id, displayName:req.user.displayName, user: req.user.emails[0].value });

        const user = req.user;
        const finduser = await usermodels.findOne({ email: req.user.emails[0].value });
        if (!finduser) {
            const user1 = await usermodels.create({
                username: req.user.displayName,
                email: req.user.emails[0].value,
                password: req.user.id
            });
            user1.save();
        }

        const newuser = await usermodels.findOne({ email: req.user.emails[0].value });
        console.log("Google user:", newuser);
        const token = jwt.sign({ id: newuser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        await sendEmail(req.user.emails[0].value, "Welcome to Our App", "Thank you for signing up! We're excited to have you on board.");

        res.redirect("https://monster-engry-drink-1.onrender.com/");
        // res.status(200).json({ message: "Google authentication successful" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong", error: error.message });
    }
}

async function loginUser(req, res) {
    try {
        const { email, password } = req.body;
        const user = await usermodels.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
        res.cookie('token', token);
        res.status(200).json({ message: "Login successful" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function contactUser(req, res) {
    try {
        const { name, email, phone, message } = req.body;
        const user = await Contact.create({ name, email, phone, message });
        user.save();
        res.status(201).json({ message: "Message sent successfully" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function createMemberShip(req, res) {
    try {
        let { fullname: { firstName }, email } = await usermodels.findById(req.user._id);
        const { type, startingDate, endingDate } = req.body;
        Membership.create({ name: firstName, email, type, startingDate, endingDate });
        res.status(200).json({ message: "Membership granted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function hiring(req, res) {
    const file = req.file;

    if (!file) {
        return res.status(400).json({ message: "No file received" });
    }

    console.log("File received:", file);

    const result = await uploadFile(file.buffer, `${uuidv4()}`);
    console.log(req.body);
    const post = await hiringPost.create({
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
        image: result.url,
        user: req.user._id
    });

    res.json({
        message: "Post created successfully",
        post
    });
}
async function customTshirt(req, res) {
    const file = req.file;
    if (!file) {
        return res.status(400).json({ message: "No file received" });
    }

    const result = await uploadFile(file.buffer, `${uuidv4()}`);
    const post = await customModels.create({
        image: result.url,
        user: req.user._id
    });

    res.json({
        message: "Post created successfully",
        post
    });
}
async function getcustomTshirt(req, res) {
    try {
        const customTshirts = await customModels.find({ user: req.user._id });
        res.status(200).json({ customTshirts });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}


async function addtocart(req, res) {
    try {
        const userExists = await usermodels.find({ _id: req.user._id });
        if (!userExists) {
            return res.status(400).json({ message: "User not found" });
        }
        const ProfileExists = await ProfileModel.findOne({ userId: req.user._id });
        console.log("Request body:", ProfileExists);
        if (!ProfileExists || ProfileExists === null) {
            return res.status(400).json({ message: "Profile not found. Please create your profile first." });
        }


        const existingCart = await CartModel.findOne({ userId: req.user._id, cart: { $elemMatch: { name: req.body.product.name } } });
        console.log("Existing cart item:", existingCart, "  user:", req.user._id);
        if (existingCart) {
            return res.status(400).json({ message: "Product already in cart" });
        }
        const { name, description, price, imageUrl, size } = req.body.product;
        const quantity = req.body.quantity || 1;
        await CartModel.findOneAndUpdate(
            { userId: req.user._id },
            {
                $push: {
                    cart: {
                        name,
                        description,
                        price,
                        imageUrl,
                        size,
                        quantity,
                    },
                },
            },
            { upsert: true, new: true }
        );

        res.status(200).json({ message: "Add to cart successfully" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function getaddtocart(req, res) {
    try {
        const userExists = await usermodels.find({ _id: req.user._id });
        if (!userExists) {
            return res.status(400).json({ message: "User not found" });
        }
        const cartItems = await CartModel.findOne({ userId: req.user._id });
        res.status(200).json({ cartItems });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function deleteaddtocart(req, res) {
    try {
        console.log("Deleting item with ID:", req.params.cartName);
        const userExists = await usermodels.find({ _id: req.user._id });
        if (!userExists) {
            return res.status(400).json({ message: "User not found" });
        }
        const cartItem = await CartModel.findOneAndUpdate(
            { userId: req.user._id },
            { $pull: { cart: { name: req.params.cartName } } },
            { new: true }
        );
        if (!cartItem) {
            return res.status(404).json({ message: "Item not found in cart" });
        }
        res.status(200).json({ message: "Item removed from cart" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function Profile(req, res) {
    try {
        const user = await usermodels.findById(req.user._id).select('-password');
        const profileExists = await ProfileModel.findOne({ userId: req.user._id });
        console.log("Profile exists:", profileExists);
        if (profileExists) {
            return res.status(200).json({ profile: profileExists, message: "Profile already exists" });
        }
        // const { name, city, state, address, pincode, phoneno } = req.body;
        // const profile = await ProfileModel.create({
        //     userId: req.user._id,
        //     name,
        //     city,
        //     state,
        //     address,
        //     pincode,
        //     phoneno
        // });
        // profile.save();
        // res.status(200).json({ user, profile });
        res.status(200).json({ user, message: "Profile does not exist" });
    } catch (error) {
        res.status(200).json({ message: "Something went wrong" });
    }
}


async function CreateProfile(req, res) {
    try {
        const {
            name,
            city,
            state,
            address,
            pincode,
            phoneno,
        } = req.body;

        // Validate required fields
        if (
            !name ||
            !city ||
            !state ||
            !address ||
            !pincode ||
            !phoneno
        ) {
            return res.status(400).json({
                success: false,
                message: "All profile fields are required",
            });
        }

        // Validate phone number
        if (!/^[6-9]\d{9}$/.test(phoneno)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 10-digit phone number",
            });
        }

        // Validate PIN code
        if (!/^\d{6}$/.test(pincode)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 6-digit PIN code",
            });
        }

        // Check if profile already exists
        const existingProfile = await ProfileModel.findOne({
            userId: req.user.id,
        });

        if (existingProfile) {
            return res.status(409).json({
                success: false,
                message: "Profile already exists. Please update it.",
            });
        }

        // Create profile
        const profile = await ProfileModel.create({
            name,
            city,
            state,
            address,
            pincode,
            phoneno,
            userId: req.user.id,
        });

        console.log("Profile created:", profile);
        return res.status(201).json({
            success: true,
            message: "Profile created successfully",
            profile,
        });

    } catch (error) {
        console.error("Create profile error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Profile already exists",
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}
async function UpdateProfile(req, res) {
    try {
        const {
            name,
            city,
            state,
            address,
            pincode,
            phoneno
        } = req.body;

        // Validate required fields
        if (
            !name?.trim() ||
            !city?.trim() ||
            !state?.trim() ||
            !address?.trim() ||
            !pincode ||
            !phoneno
        ) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Validate phone number
        if (!/^[6-9]\d{9}$/.test(phoneno)) {
            return res.status(400).json({
                success: false,
                message: "Invalid phone number."
            });
        }

        // Validate PIN code
        if (!/^\d{6}$/.test(pincode)) {
            return res.status(400).json({
                success: false,
                message: "Invalid PIN code."
            });
        }

        // Find profile using authenticated user's ID
        const profile = await ProfileModel.findOne({
            userId: req.user.id
        });

        console.log("Profile   updating:", req);
        if (!profile) {
            //    CreateProfile(req, res); // Call CreateProfile if profile doesn't exist
            return res.status(404).json({
                success: false,
                message: "Profile not found. Please create your profile first."
            });
        }

        // Update profile
        profile.userId = req.user.id;
        profile.name = name.trim();
        profile.city = city.trim();
        profile.state = state.trim();
        profile.address = address.trim();
        profile.pincode = pincode;
        profile.phoneno = phoneno;

        await profile.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            profile
        });

    } catch (error) {
        console.error("Update profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error."
        });
    }
}

async function myorder(req, res) {
    try {
        const userExists = await usermodels.find({ _id: req.user._id });
        if (!userExists) {
            return res.status(400).json({ message: "User not found" });
        }
        const orders = await OrderModel.find({ userId: req.user._id });
        res.status(200).json(orders);
    } catch (error) {
        console.error("Fetch orders error:", error);
        res.status(500).json({ message: "Something went wrong" });
    }
}

async function order(req, res) {
    try {
        const userExists = await usermodels.find({ _id: req.user._id });
        if (!userExists) {
            return res.status(400).json({ message: "User not found" });
        }
        const { name, description, price, imageUrl, quantity, size } = req.body;
        const qty = req.body.quantity || 1;
        await OrderModel.findOneAndUpdate(
            { userId: req.user._id },
            {
                $push: {
                    orders: {
                        name,
                        description,
                        price,
                        imageUrl,
                        size,
                        quantity,
                    },
                },
            },
            { upsert: true, new: true }
        );

        res.status(200).json({ message: "Order placed successfully" });
    } catch (error) {
        res.status(500).json({ message: "Something went wrong" });
    }
}

module.exports = { authUser,registerUser, loginUser, googleAuth, contactUser, deleteaddtocart, getcustomTshirt, customTshirt, getaddtocart, createMemberShip, hiring, addtocart, UpdateProfile, CreateProfile, Profile, myorder, order };
