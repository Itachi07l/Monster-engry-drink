const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
    name: { type: String,required:true },
    city: { type: String,required:true },
    state: {type: String,required:true},
    address: { type: String,required:true },
    pincode: { type: String,required:true },
    phoneno: { type: String,required:true },
    userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
          unique: true,
        },
},{ timestamps: true }
);

const Profile = mongoose.model("Profile", profileSchema);
module.exports = Profile;