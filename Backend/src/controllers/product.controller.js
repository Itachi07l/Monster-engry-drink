const productmodel = require("../models/product.model");
const paymentmodel = require("../models/payment.model");  
async function createproduct(req, res) {
    try {
        const { image, title, description, price:{amount, currency} } = req.body;
        const product = await productmodel.create({
            image,title,description,price: {amount,currency}
        });
        res.status(201).json({product,message:"product created successfully"});
    } catch (err) {
        res.status(500).send(err);
    } 
}

async function getProducts(req, res) {
     try {
        const products = await productmodel.find()
         res.json({ products });
    } catch (e) { res.status(500).json({ message: 'Could not fetch products',e: e }); }
}
async function getProductsFilteredBySlug(req, res) {
    try {
    const product = await productmodel.findOne({
      slug: req.params.slug
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }

// try { const product = await Product.findOne({ slug: req.params.slug, isAvailable: true }).lean(); if (!product) return res.status(404).json({ message: 'Product not found' }); res.json({ product }); } catch { res.status(500).json({ message: 'Could not fetch product' }); } 
}

module.exports = { createproduct, getProducts, getProductsFilteredBySlug };