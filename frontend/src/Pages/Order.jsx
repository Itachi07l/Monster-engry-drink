
import { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  ShoppingBag,
  ArrowLeft,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Zap,
  CalendarDays,
  Hash,
} from "lucide-react";
import { Link } from "react-router-dom";

const api = axios.create({
  baseURL: "https://monster-engry-drink.onrender.com/auth",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(price) || 0);

export default function Order() {
  const [orders, setOrders] = useState([]);
  const [createdAt, setCreatedAt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

const fetchOrders = async (showLoader = true) => {
  try {
    if (showLoader) setLoading(true);

    setError("");

    const { data } = await api.get("/order", {
      timeout: 15000,
    });

    console.log("Backend orders:", data);

    // Backend returns an array of Order documents
    const orderDocuments = Array.isArray(data)
      ? data
      : Array.isArray(data.orders)
        ? data.orders
        : [];

    // Extract all purchased products
    const allItems = orderDocuments.flatMap((order) =>
      (order.orders || []).map((item) => ({
        ...item,
        orderId: order._id,
        orderDate: order.createdAt,
      }))
    );

    setOrders(allItems);

    setCreatedAt(
      orderDocuments.length > 0
        ? orderDocuments[0].createdAt
        : null
    );

  } catch (err) {
    console.error("Fetch orders error:", err);

    setError(
      err.response?.data?.message ||
      "Unable to load your orders."
    );

  } finally {
    setLoading(false);
    setRefreshing(false);
  }
};

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchOrders(false);
  };

  const totalItems = orders.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  const totalAmount = orders.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) *
        Number(item.quantity || 1),
    0
  );

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-[#080a08] flex flex-col items-center justify-center text-[#a5ff00]">
        <LoaderCircle
          size={45}
          className="animate-spin"
        />
        <p className="mt-5 text-xs font-black tracking-[4px]">
          LOADING YOUR ORDERS
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080a08] text-white relative overflow-hidden">

      {/* Background effects */}
      <div className="fixed top-[-180px] left-[20%] w-[400px] h-[400px] bg-[#a5ff00]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="fixed bottom-[-180px] right-[-100px] w-[400px] h-[400px] bg-green-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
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

      <main className="relative z-10 max-w-6xl mx-auto px-5 py-12 md:py-16">

        {/* Heading */}
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">

          <div>
            <div className="flex items-center gap-2 text-[#a5ff00] text-xs font-black tracking-[4px] mb-4">
              <Zap size={15} fill="currentColor" />
              MEMBER ZONE
            </div>

            <h1 className="text-4xl md:text-6xl font-black tracking-tight">
              MY <span className="text-[#a5ff00]">ORDERS.</span>
            </h1>

            <p className="text-gray-500 mt-4 text-sm">
              Track and review your Monster Energy purchases.
            </p>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-xs font-bold tracking-widest hover:border-[#a5ff00]/50 hover:text-[#a5ff00] transition disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={refreshing ? "animate-spin" : ""}
            />
            REFRESH
          </button>
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-8 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 flex items-center gap-3"
            >
              <AlertCircle size={20} />
              <p className="text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Orders exist */}
        {orders.length > 0 ? (
          <div className="space-y-8">

            {/* Summary cards */}
            <div className="grid sm:grid-cols-3 gap-4">

              <div className="bg-[#101410] border border-white/10 rounded-2xl p-6">
                <Package className="text-[#a5ff00] mb-4" size={25} />
                <p className="text-gray-500 text-xs font-bold tracking-widest">
                  TOTAL PRODUCTS
                </p>
                <h2 className="text-3xl font-black mt-2">
                  {orders.length}
                </h2>
              </div>

              <div className="bg-[#101410] border border-white/10 rounded-2xl p-6">
                <ShoppingBag className="text-[#a5ff00] mb-4" size={25} />
                <p className="text-gray-500 text-xs font-bold tracking-widest">
                  TOTAL QUANTITY
                </p>
                <h2 className="text-3xl font-black mt-2">
                  {totalItems}
                </h2>
              </div>

              <div className="bg-[#101410] border border-white/10 rounded-2xl p-6">
                <CheckCircle2 className="text-[#a5ff00] mb-4" size={25} />
                <p className="text-gray-500 text-xs font-bold tracking-widest">
                  TOTAL VALUE
                </p>
                <h2 className="text-2xl font-black mt-2 text-[#a5ff00]">
                  {formatPrice(totalAmount)}
                </h2>
              </div>

            </div>

            {/* Order information */}
            <div className="bg-[#101410] border border-white/10 rounded-2xl overflow-hidden">

              <div className="p-6 md:p-8 border-b border-white/10 flex flex-wrap justify-between items-center gap-4">

                <div>
                  <h2 className="text-xl font-black">
                    ORDER DETAILS
                  </h2>

                  <p className="text-gray-500 text-xs mt-2">
                    Your purchased products
                  </p>
                </div>

                {createdAt && (
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <CalendarDays size={16} className="text-[#a5ff00]" />
                    {new Date(createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                )}

              </div>

              <div className="p-5 md:p-8 space-y-5">

                {orders.map((item, index) => (
                  <motion.div
                    key={`${item.name}-${item.size}-${index}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.08 }}
                    className="flex flex-col sm:flex-row gap-5 p-4 rounded-2xl bg-[#080a08] border border-white/10 hover:border-[#a5ff00]/30 transition"
                  >

                    {/* Product image */}
                    <div className="w-full sm:w-32 h-40 sm:h-32 shrink-0 bg-[#141914] rounded-xl overflow-hidden flex items-center justify-center">

                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        className="w-full h-full object-contain p-3"
                      />

                    </div>

                    {/* Product details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-4">

                      <div>
                        <div className="flex flex-wrap justify-between gap-3">

                          <h3 className="text-lg md:text-xl font-black uppercase">
                            {item.name}
                          </h3>

                          <span className="text-[#a5ff00] font-black">
                            {formatPrice(item.price)}
                          </span>

                        </div>

                        <p className="text-gray-500 text-sm mt-2 leading-6">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-5 text-xs font-bold">

                        <span className="text-gray-400 flex items-center gap-2">
                          <Package size={15} className="text-[#a5ff00]" />
                          SIZE: {item.size}
                        </span>

                        <span className="text-gray-400 flex items-center gap-2">
                          <Hash size={15} className="text-[#a5ff00]" />
                          QTY: {item.quantity || 1}
                        </span>

                        <span className="text-[#a5ff00]">
                          SUBTOTAL: {formatPrice(
                            Number(item.price) * Number(item.quantity || 1)
                          )}
                        </span>

                      </div>

                    </div>

                  </motion.div>
                ))}

              </div>

              {/* Total */}
              <div className="border-t border-white/10 p-6 md:p-8 flex flex-wrap justify-between items-center gap-4">

                <div>
                  <p className="text-gray-500 text-xs font-bold tracking-widest">
                    TOTAL ORDER VALUE
                  </p>

                  <p className="text-gray-600 text-xs mt-2">
                    {totalItems} items in your order
                  </p>
                </div>

                <h2 className="text-3xl font-black text-[#a5ff00]">
                  {formatPrice(totalAmount)}
                </h2>

              </div>

            </div>

          </div>
        ) : (

          /* Empty orders */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="min-h-[400px] bg-[#101410] border border-white/10 rounded-2xl flex flex-col items-center justify-center text-center p-8"
          >

            <div className="w-24 h-24 rounded-3xl bg-[#a5ff00]/10 flex items-center justify-center text-[#a5ff00] mb-7">
              <ShoppingBag size={42} />
            </div>

            <h2 className="text-3xl font-black">
              NO ORDERS <span className="text-[#a5ff00]">YET.</span>
            </h2>

            <p className="text-gray-500 text-sm max-w-md mt-4 leading-7">
              You haven't placed any orders yet. Explore our products and find your next energy boost.
            </p>

            <Link
              to="/products"
              className="mt-8 px-8 py-4 bg-[#a5ff00] text-black rounded-xl font-black text-xs tracking-widest hover:bg-[#b8ff40] transition"
            >
              EXPLORE PRODUCTS
            </Link>

          </motion.div>
        )}

      </main>
    </div>
  );
}
