const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    // name: String,
    // slug: String,
    // category: String,
    // tagline: String,
    // description: String,
    // size: String,
    // price: Number,
    // currency: {
    //     type: String,
    //     enum: ["INR", "USD", "EUR"],
    //     default: "INR",
    // },
    // flavor: String,
    // caffeineMg: Number,
    // sugar: String,
    // featured: Boolean,
    // imageUrl: String
    name:{type:String,required:true,trim:true}, slug:{type:String,required:true,unique:true,lowercase:true,trim:true},
 category:{type:String,required:true,index:true}, tagline:{type:String,default:''}, description:{type:String,required:true},
 size:{type:String,required:true}, price:{type:Number,required:true,min:0}, currency:{type:String,default:'INR'},
 flavor:{type:String,default:''}, caffeineMg:{type:Number,default:null}, sugar:{type:String,default:'Check label'},
 featured:{type:Boolean,default:false}, imageUrl:{type:String,default:''}, isAvailable:{type:Boolean,default:true}
}, { timestamps: true });

const Product = mongoose.model("product", productSchema);
module.exports = Product;