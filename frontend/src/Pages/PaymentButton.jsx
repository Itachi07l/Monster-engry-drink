import axios from "axios";
function PaymentButton({ findProduct }) {
  const handlePayment = async () => {
    try {
      const { data: order } = await axios.post("https://monster-engry-drink.onrender.com/payments/create-order");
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

            axios
              .post(
                "https://monster-engry-drink.onrender.com/auth/order",
                {
                  imageUrl: findProduct.imageUrl,
                  name: findProduct.name,
                  description: findProduct.description,
                  price: findProduct.price,
                  size: findProduct.size,
                  quantity: 1,
                },
                { withCredentials: true }
              )
              .then((response) => {
                console.log("Order created successfully:", response.data);
                alert("Payment successful and order created!");
              })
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
    <button onClick={handlePayment} style={{ padding: "10px 20px", background: "#3399cc", color: "#fff", border: "none", borderRadius: "5px" }}>
      Pay Now
    </button>
  );
}

export default PaymentButton;
// import React from "react";
// import axios from "axios";
// import Swal from 'sweetalert2'
// function PaymentButton() {
//   function add30Days(dateStr) {
//     let [day, month, year] = dateStr.split('/').map(Number);
//     year += 2000;
//     let date = new Date(year, month - 1, day);
//     date.setDate(date.getDate() + 60);

//     let newDay = String(date.getDate()).padStart(2, '0');
//     let newMonth = String(date.getMonth() + 1).padStart(2, '0');
//     let newYear = String(date.getFullYear()).slice(2);
//     return `${newDay}/${newMonth}/${newYear}`;
//   }
//   function getCurrentDate() {
//   const now = new Date();

//   const day = String(now.getDate()).padStart(2, '0');
//   const month = String(now.getMonth() + 1).padStart(2, '0');
//   const year = String(now.getFullYear()).slice(-2); // last two digits

//   return `${day}/${month}/${year}`;
// }
//   const handlePayment = async () => {
//     try {
//       const { data: order } = await axios.post("http://localhost:3000/payments/create-order");

//       const options = {
//         key: "rzp_test_RPQPqE5NJlw5Qu", // from .env (frontend can use only key_id)
//         amount: order.amount,
//         currency: order.currency,
//         name: "My Company",
//         description: "Test Transaction",
//         order_id: order.id,
//         handler: async function (response) {
//           const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = response;
//           try {
//             await axios.post("http://localhost:3000/payments/verify", {
//               razorpayOrderId: razorpay_order_id,
//               razorpayPaymentId: razorpay_payment_id,
//               signature: razorpay_signature,
//             });
//             Swal.fire({
//               title: "Good job!",
//               text: "You clicked the button!",
//               icon: "success"
//             });
    
//            axios.post("http://localhost:3000/membership/create-member",{
//             type:"Premium",
//             startingDate:getCurrentDate(),
//             endingDate:add30Days(getCurrentDate())
//           },{
//             withCredentials:true
//           });
//           } catch (err) {
//             alert("Payment verification failed!");
//           }
//         },
//         prefill: {
//           name: "Test User",
//           email: "test@example.com",
//           contact: "9665386310"
//         },
//         theme: {
//           color: "#3399cc"
//         }
//       };

//       const rzp = new window.Razorpay(options);
//       rzp.open();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <button onClick={handlePayment} style={{ padding: "10px 20px", background: "#3399cc", color: "#fff", border: "none", borderRadius: "5px" }}>
//       Pay Now
//     </button>
//   );
// }

// export default PaymentButton;
