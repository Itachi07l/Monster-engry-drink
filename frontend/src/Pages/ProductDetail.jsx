import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import {
  ArrowLeft,
  ArrowUpRight,
  Zap,
  ShoppingBag
} from "lucide-react";
import "../ProductDetail.css";
import { productApi } from "./productApi";
import PaymentButton from './PaymentButton';
import { toast } from "react-toastify"
export default function ProductDetail() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await productApi.getBySlug(slug);

        const data = response.product || response.data?.product || response.data || response;

        if (!data || !data.name) {
          throw new Error("Product not found.");
        }
        setProduct(data);
      } catch (err) {
        console.error("Product detail error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to load this product."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return (
      <div className="detail-loading">
        <Zap size={30} />
        <h2>LOADING PRODUCT...</h2>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="detail-loading">
        <h2>PRODUCT NOT FOUND</h2>
        <p>{error}</p>
        <Link to="/products" className="back-link">
          <ArrowLeft size={17} /> Back to products
        </Link>
      </div>
    );
  }
  const addToCart = async (product) => {
    try {
      const { data } = await axios.post(
        "https://monster-engry-drink.onrender.com/auth/addtocart",
        {
          product
        },
        {
          withCredentials: true,
        }
      );

      alert("Product added to cart successfully!");
        // await toast('🦄 Product added to cart successfully ', {
        //             position: "top-right",
        //             autoClose: 5000,
        //             hideProgressBar: false,
        //             closeOnClick: false,
        //             pauseOnHover: true,
        //             draggable: true,
        //             progress: undefined,
        //             theme: "light",
        //         });

    } catch (error) {
      console.error(
        "Add to cart error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Unable to add product to cart"
      );
        // await toast('🦄 Unable to add product to cart ', {
        //             position: "top-right",
        //             autoClose: 5000,
        //             hideProgressBar: false,
        //             closeOnClick: false,
        //             pauseOnHover: true,
        //             draggable: true,
        //             progress: undefined,
        //             theme: "light",
        //         });
    }
  };

  const handlePayment = async (product) => {
    try {
      const { data: order } = await axios.post("http://localhost:3000/payments/create-order");
      const options = {
        key: "rzp_test_UGeu42aYm5OykD", // from .env (frontend can use only key_id)
        amount: order.amount,
        currency: order.currency,
        name: "My Company",
        description: "Test Transaction",
        order_id: order.id,
        handler: async function (response) {
          const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
          try {
            await axios.post("http://localhost:3000/payments/verify", {
              razorpayOrderId: razorpay_order_id,
              razorpayPaymentId: razorpay_payment_id,
              signature: razorpay_signature,
            });


          console.log("Product details being sent to order:", product);
            axios.post("http://localhost:3000/auth/order",
                {
                  imageUrl: product.imageUrl,
                  name: product.name,
                  description: product.description,
                  price: product.price,
                  size: product.size,
                  quantity: 1,
                },
                { withCredentials: true }
              )
              
          } catch (err) {
            alert("Payment verification failed!");
          }
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9665386310"
        },
        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="product-detail-page">
      <header className="detail-header">
        <Link to="/products" className="back-link">
          <ArrowLeft size={18} />
          BACK TO LINEUP
        </Link>

        <Link to="/" className="detail-brand">
          MONSTER <span>ENERGY</span>
        </Link>
      </header>

      <main className="detail-container">
        <div className="detail-breadcrumb">
          HOME / PRODUCTS / {product.name?.toUpperCase()}
        </div>

        <section className="detail-grid">
          <motion.div
            className="detail-image-section"
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="detail-image-halo" />

            {product.featured && (
              <span className="detail-featured">FEATURED DROP</span>
            )}

            <img
              src={product.imageUrl}
              alt={product.name}
              className="detail-product-image"
            />

            <span className="detail-image-caption">
              MONSTER ENERGY / THE LINEUP
            </span>
          </motion.div>

          <motion.div
            className="detail-information"
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="detail-category">
              /// {product.category}
            </span>

            <h1>
              {product.name}
            </h1>

            <p className="detail-tagline">
              {product.tagline}
            </p>

            <p className="detail-description">
              {product.description}
            </p>

            <div className="detail-price">
              ₹{Number(product.price).toLocaleString("en-IN")}
              <small> / {product.size}</small>
            </div>

            <div className="detail-divider" />

            <h3>PRODUCT SPECIFICATIONS</h3>

            <div className="detail-spec-grid">
              <div>
                <small>FLAVOR</small>
                <strong>{product.flavor || "—"}</strong>
              </div>

              <div>
                <small>SIZE</small>
                <strong>{product.size || "—"}</strong>
              </div>

              <div>
                <small>CAFFEINE</small>
                <strong>
                  {product.caffeineMg ?? "—"} mg
                </strong>
              </div>

              <div>
                <small>SUGAR</small>
                <strong>{product.sugar || "—"}</strong>
              </div>

              <div>
                <small>CATEGORY</small>
                <strong>{product.category || "—"}</strong>
              </div>

              <div>
                <small>AVAILABILITY</small>
                <strong>
                  {product.isAvailable === false
                    ? "Unavailable"
                    : "Available"}
                </strong>
              </div>
            </div>

            <div className="detail-actions">
              
                <ShoppingBag size={18} />
                {product.isAvailable === false
                  ? "CURRENTLY UNAVAILABLE"
                  : <PaymentButton findProduct={product} />}
             

              <button
                className="detail-back-button"
                onClick={() => addToCart(product)}
              >
                Add To Cart <ArrowUpRight size={17} />
              </button>
            </div>

            <p className="detail-disclaimer">
              Product details, prices and availability may vary by market.
              Always check the product label for accurate nutritional information.
            </p>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
