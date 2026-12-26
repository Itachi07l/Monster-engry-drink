
import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Zap,
  ShoppingCart,
  LoaderCircle,
  PackageOpen,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify"
const API_URL = "https://monster-engry-drink.onrender.com/auth";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const AddToCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // Fetch cart details
  const fetchCart = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      setError("");

      const response = await api.get("/addtocart");

      const items = response.data?.cartItems?.cart || [];

      setCartItems(Array.isArray(items) ? items : []);

    } catch (err) {
      console.error("Fetch cart error:", err);
      setError(
        err.response?.data?.message ||
        "Unable to load your cart."
      );
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Update quantity locally
  const updateQuantity = (id, change) => {
    setCartItems((previous) =>
      previous.map((item) => {
        const itemId = item._id || item.productId?._id;

        if (itemId !== id) return item;

        const currentQuantity = Number(item.quantity) || 1;
        const newQuantity = Math.max(1, currentQuantity + change);

        return {
          ...item,
          quantity: newQuantity,
        };
      })
    );
  };

  // Remove item locally
  const removeItem = async (cartName) => {
    try {
      setUpdatingId(cartName);

      const { data } = await api.delete(
        `/addtocart/${encodeURIComponent(cartName)}`
      );

      if (data.success) {
        console.log("Deleted:", data.message);

        // Fetch updated cart from backend without showing loading screen
        await fetchCart(false);
      }
      window.location.reload()

    } catch (error) {
      console.error(
        "Remove item error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Unable to remove item"
      );
        //  toast('🦄 Unable to remove item ', {
        //             position: "top-right",
        //             autoClose: 5000,
        //             hideProgressBar: false,
        //             closeOnClick: false,
        //             pauseOnHover: true,
        //             draggable: true,
        //             progress: undefined,
        //             theme: "light",
        //         });

    } finally {
      setUpdatingId(null);
    }
  };
  // Get product information whether populated or nested
  const getProduct = (item) => {
    return typeof item.productId === "object" && item.productId !== null
      ? item.productId
      : item;
  };

  const getPrice = (item) => {
    const product = getProduct(item);
    return Number(product.price) || 0;
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + getPrice(item) * (Number(item.quantity) || 1),
    0
  );

  const shipping = cartItems.length > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(price);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080b08] flex flex-col items-center justify-center text-white">
        <LoaderCircle className="w-12 h-12 text-lime-400 animate-spin" />
        <p className="mt-4 text-gray-400 tracking-widest uppercase text-sm">
          Loading your cart...
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-[#080b08] flex flex-col items-center justify-center text-white px-6">
        <PackageOpen className="w-16 h-16 text-red-400 mb-5" />
        <h2 className="text-2xl font-bold mb-3">Something went wrong</h2>
        <p className="text-gray-400 mb-6 text-center">{error}</p>
        <button
          onClick={fetchCart}
          className="flex items-center gap-2 bg-lime-400 text-black px-6 py-3 rounded-xl font-bold hover:bg-lime-300 transition"
        >
          <RefreshCw size={18} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080b08] text-white relative overflow-hidden">
<header className="relative z-10 border-b border-white/10 px-6 md:px-12 py-5 flex justify-between items-center">

        <Link to="/" className="flex items-center gap-3">
          <span className="text-3xl text-[#a5ff00] font-black">
            Ⅲ
          </span>

          <span className="font-black tracking-[2px] text-lg">
            MONSTER
            <span className="block text-[#a5ff00] text-[9px] tracking-[5px]">
              ENERGY
            </span>
          </span>
        </Link>

        <Link
          to="/"
          className="flex items-center gap-2 text-xs font-bold tracking-widest text-gray-400 hover:text-[#a5ff00] transition"
        >
          <ArrowLeft size={16} />
          BACK TO HOME
        </Link>
      </header>

      {/* Background effects */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-lime-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 py-16">

 
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 text-lime-400 mb-4">
            <Zap size={20} />
            <span className="text-xs tracking-[0.35em] font-bold uppercase">
              Monster Energy Store
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
            <div>
              <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
                Your <span className="text-lime-400">Cart.</span>
              </h1>
              <p className="text-gray-400 mt-3">
                Your energy. Your selection. Ready for checkout.
              </p>
            </div>

            <div className="flex items-center gap-3 text-gray-400">
              <ShoppingBag className="text-lime-400" />
              <span>
                {cartItems.length} {cartItems.length === 1 ? "Item" : "Items"}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Empty cart */}
        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-white/10 bg-white/[0.03] rounded-3xl py-20 px-5 text-center"
          >
            <ShoppingCart className="w-20 h-20 mx-auto text-lime-400/70 mb-6" />
            <h2 className="text-3xl font-black uppercase">
              Your cart is empty
            </h2>
            <p className="text-gray-400 mt-3 mb-8">
              Looks like you haven't added any energy yet.
            </p>
            <a
              href="/products"
              className="inline-flex items-center gap-3 bg-lime-400 text-black px-8 py-4 rounded-xl font-black uppercase hover:bg-lime-300 hover:scale-105 transition"
            >
              Explore Products <ArrowRight size={20} />
            </a>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Cart products */}
            <div className="lg:col-span-2 space-y-5">
              <AnimatePresence>
                {cartItems.map((item, index) => {
                  const product = getProduct(item);
                  const id = item._id || product._id;
                  const quantity = Number(item.quantity) || 1;

                  return (
                    <motion.div
                      key={id}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      className="group relative bg-[#111611] border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row gap-6 hover:border-lime-400/50 hover:shadow-[0_0_35px_rgba(163,230,53,0.08)] transition-all duration-300"
                    >
                      {/* Product image */}
                      <div className="w-full sm:w-40 h-48 sm:h-40 shrink-0 bg-[#080b08] rounded-xl overflow-hidden flex items-center justify-center">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.name || "Product"}
                            className="w-full h-full object-contain p-3 group-hover:scale-110 transition-transform duration-500"
                          />
                        ) : (
                          <Zap className="w-16 h-16 text-lime-400" />
                        )}
                      </div>

                      {/* Product details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between gap-3">
                            <div>
                              <p className="text-lime-400 text-xs uppercase tracking-widest font-bold">
                                Monster Energy
                              </p>
                              <h2 className="text-2xl font-black uppercase mt-1">
                                {product.name || "Energy Drink"}
                              </h2>
                            </div>

                            {/* <button
                              onClick={() => removeItem(id)}
                              className="text-gray-500 hover:text-red-400 transition h-fit"
                              title="Remove item"
                            >
                              <Trash2 size={20} />
                            </button> */}
                            <button
                              onClick={() => removeItem(product.name)}
                              disabled={updatingId === product.name}
                              className="text-gray-500 hover:text-red-400 transition"
                            >
                              {updatingId === product.name ? (
                                <LoaderCircle size={20} className="animate-spin" />
                              ) : (
                                <Trash2 size={20} />
                              )}
                            </button>
                          </div>

                          <p className="text-gray-400 text-sm mt-3 line-clamp-2">
                            {product.description || "Monster Energy product"}
                          </p>

                          <div className="flex flex-wrap gap-3 mt-4">
                            <span className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-gray-300">
                              Size: {product.size || "Standard"}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
                          {/* Quantity controls */}
                          <div className="flex items-center bg-black border border-white/10 rounded-xl overflow-hidden">
                            <button
                              onClick={() => updateQuantity(id, -1)}
                              disabled={quantity <= 1}
                              className="p-3 text-gray-400 hover:text-lime-400 disabled:opacity-30 transition"
                            >
                              <Minus size={16} />
                            </button>

                            <span className="w-10 text-center font-bold">
                              {quantity}
                            </span>

                            <button
                              onClick={() => updateQuantity(id, 1)}
                              className="p-3 text-gray-400 hover:text-lime-400 transition"
                            >
                              <Plus size={16} />
                            </button>
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-gray-500">Total</p>
                            <p className="text-xl font-black text-lime-400">
                              {formatPrice(getPrice(item) * quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Order summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="h-fit bg-[#111611] border border-white/10 rounded-2xl p-7 sticky top-24"
            >
              <h2 className="text-2xl font-black uppercase mb-7">
                Order <span className="text-lime-400">Summary</span>
              </h2>

              <div className="space-y-5 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Items ({cartItems.length})</span>
                  <span className="text-white">{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-lime-400">FREE</span>
                </div>

                <div className="border-t border-white/10 pt-5 flex justify-between">
                  <span className="font-bold uppercase">Total</span>
                  <span className="text-2xl font-black text-lime-400">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => alert("Connect your checkout page here.")}
                className="w-full mt-8 bg-lime-400 text-black py-4 rounded-xl font-black uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-lime-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.3)] hover:-translate-y-1 transition-all duration-300"
              >
                Proceed to Checkout
                <ArrowRight size={20} />
              </button>

              <p className="text-xs text-gray-500 text-center mt-5">
                Secure checkout · Monster Energy Store
              </p>

              <button
                onClick={fetchCart}
                className="w-full mt-5 flex justify-center items-center gap-2 text-gray-400 hover:text-lime-400 text-sm transition"
              >
                <RefreshCw size={15} />
                Refresh cart
              </button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddToCart;
