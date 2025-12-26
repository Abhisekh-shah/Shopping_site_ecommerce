// import axios from "axios";
// import React, { useContext, useState } from "react";
// import { toast } from "react-toastify";
// import { assets } from "../assets/assets";
// import CartTotal from "../components/CartTotal";
// import Title from "../components/Title";
// import { ShopContext } from "../context/ShopContext";

// function PlaceOrder() {
//   const [method, setMethod] = useState("cod");
//   const {
//     navigate,
//     backendUrl,
//     token,
//     cartItems,
//     setCartItems,
//     getCartAmount,
//     delivery_fee,
//     products,
//   } = useContext(ShopContext);

//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zipcode: "",
//     country: "",
//     phone: "",
//   });
//   const onChangeHandler = (e) => {
//     const name = e.target.name;
//     const value = e.target.value;

//     setFormData((data) => ({ ...data, [name]: value }));
//   };
//   const onSubmitHandler = async (e) => {
//     e.preventDefault();
//     try {
//       let orderItems = [];

//       for (const items in cartItems) {
//         for (const item in cartItems[items]) {
//           if (cartItems[items][item] > 0) {
//             const itemInfo = structuredClone(
//               products.find((product) => product._id === items)
//             );
//             if (itemInfo) {
//               itemInfo.size = item;
//               itemInfo.quantity = cartItems[items][item];
//               orderItems.push(itemInfo);
//             }
//           }
//         }
//       }
//       let orderData = {
//         address: formData,
//         items: orderItems,
//         amount: getCartAmount() + delivery_fee,
//       };

//       switch (method) {
//         //API Calls for COD
//         case "cod":
//           const response = await axios.post(`${backendUrl}/api/order/place`,orderData,{headers:{token}})
//           console.log(response.data);
          
//           if (response.data.success) {
//             setCartItems({})
//             navigate('/orders')
//           }else{
//             toast.error(response.data.message)
//           }
//           break;
//           case 'stripe':
//           const responseStripe = await axios.post(`${backendUrl}/api/order/stripe`,orderData,{headers:{token}})
//           if (responseStripe.data.success) {
//             const {session_url} = responseStripe.data
//             window.location.replace(session_url)
//           }else{
//             toast.error(responseStripe.data.message)
//           }
//           break;

//         default:
//           break;
//       }
//     } catch (error) {
//       console.log(error);
//       toast.error(error.message)
      
//     }
//   };

//   return (
//     <>
//       <form
//         onSubmit={onSubmitHandler}
//         className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
//       >
//         {/* -----------Left Side ------------ */}
//         <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
//           <div className="text-xl sm:text-2xl my-3">
//             <Title text1={"DELIVERY"} text2={"INFORMATION"} />
//           </div>

//           <div className="flex gap-3">
//             <input
//               required
//               onChange={onChangeHandler}
//               name="firstName"
//               value={formData.firstName}
//               className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//               type="text"
//               placeholder="First name"
//             />
//             <input
//               required
//               onChange={onChangeHandler}
//               name="lastName"
//               value={formData.lastName}
//               className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//               type="text"
//               placeholder="Last name"
//             />
//           </div>

//           <input
//             required
//             onChange={onChangeHandler}
//             name="email"
//             value={formData.email}
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//             type="email"
//             placeholder="Email address"
//           />
//           <input
//             required
//             onChange={onChangeHandler}
//             name="street"
//             value={formData.street}
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//             type="text"
//             placeholder="Street"
//           />

//           <div className="flex gap-3">
//             <input
//               required
//               onChange={onChangeHandler}
//               name="city"
//               value={formData.city}
//               className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//               type="text"
//               placeholder="City"
//             />
//             <input
//               required
//               onChange={onChangeHandler}
//               name="state"
//               value={formData.state}
//               className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//               type="text"
//               placeholder="State"
//             />
//           </div>

//           <div className="flex gap-3">
//             <input
//               required
//               onChange={onChangeHandler}
//               name="zipcode"
//               value={formData.zipcode}
//               className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//               type="number"
//               placeholder="Zipcode"
//             />
//             <input
//               required
//               onChange={onChangeHandler}
//               name="country"
//               value={formData.country}
//               className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//               type="text"
//               placeholder="Country"
//             />
//           </div>

//           <input
//             required
//             onChange={onChangeHandler}
//             name="phone"
//             value={formData.phone}
//             className="border border-gray-300 rounded py-1.5 px-3.5 w-full"
//             type="number"
//             placeholder="Phone"
//           />
//         </div>

//         {/* -----------Right Side ------------ */}
//         <div className="mt-8 w-full sm:max-w-[480px]">
//           <div className="mt-8 min-w-80">
//             <CartTotal />
//           </div>

//           <div className="mt-12">
//             <Title text1={"PAYMENT"} text2={"METHOD"} />

//             {/* -------------------Payment Method Selection------------------ */}
//             <div className="flex gap-3 flex-col lg:flex-row mt-4">
//               {/* Stripe */}
//               <div
//                 onClick={() => setMethod("stripe")}
//                 className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
//               >
//                 <p
//                   className={`min-w-3.5 h-3.5 border rounded-full ${
//                     method === "stripe" ? "bg-green-400" : ""
//                   }`}
//                 ></p>
//                 <img
//                   className="h-5 mx-4"
//                   src={assets.stripe_logo}
//                   alt="Stripe"
//                 />
//               </div>

              

//               {/* Cash on Delivery */}
//               <div
//                 onClick={() => setMethod("cod")}
//                 className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
//               >
//                 <p
//                   className={`min-w-3.5 h-3.5 border rounded-full ${
//                     method === "cod" ? "bg-green-400" : ""
//                   }`}
//                 ></p>
//                 <p className="text-gray-500 text-sm font-medium mx-4">
//                   CASH ON DELIVERY
//                 </p>
//               </div>
//             </div>

//             <div className="w-full text-end mt-8">
//               <button
//                 type="submit"
//                 className="bg-black text-white px-16 py-3 text-sm"
//               >
//                 PLACE ORDER
//               </button>
//             </div>
//           </div>
//         </div>
//       </form>
//     </>
//   );
// }

// export default PlaceOrder;


import axios from "axios";
import React, { useContext, useState } from "react";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";

function PlaceOrder() {
  const [method, setMethod] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartAmount,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const [errors, setErrors] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  // Validation regex patterns
  const validationRules = {
    firstName: {
      pattern: /^[a-zA-Z\s'-]{2,50}$/,
      message: "First name must be 2-50 characters, letters only (with spaces, hyphens, or apostrophes)"
    },
    lastName: {
      pattern: /^[a-zA-Z\s'-]{2,50}$/,
      message: "Last name must be 2-50 characters, letters only (with spaces, hyphens, or apostrophes)"
    },
    email: {
      pattern: /^[a-zA-Z][a-zA-Z0-9._-]*@[a-zA-Z0-9-]+\.[a-zA-Z]{2,6}$/,
      message: "Please enter a valid email address (e.g., user@example.com)"
    },
    street: {
      pattern: /^[a-zA-Z0-9\s,.'#-]{5,100}$/,
      message: "Street address must be 5-100 characters, alphanumeric with common punctuation"
    },
    city: {
      pattern: /^[a-zA-Z\s'-]{2,50}$/,
      message: "City must be 2-50 characters, letters only (with spaces, hyphens, or apostrophes)"
    },
    state: {
      pattern: /^[a-zA-Z\s'-]{2,50}$/,
      message: "State must be 2-50 characters, letters only"
    },
    zipcode: {
      pattern: /^[0-9]{5,10}$/,
      message: "Zipcode must be 5-10 digits only"
    },
    country: {
      pattern: /^[a-zA-Z\s'-]{2,50}$/,
      message: "Country must be 2-50 characters, letters only"
    },
    phone: {
      pattern: /^[0-9]{10,15}$/,
      message: "Phone must be 10-15 digits only"
    }
  };

  const validateField = (name, value) => {
    if (!value.trim()) {
      return "This field is required";
    }

    const rule = validationRules[name];
    if (rule && !rule.pattern.test(value)) {
      return rule.message;
    }

    return "";
  };

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    // Update form data
    setFormData((data) => ({ ...data, [name]: value }));

    // Validate field in real-time
    const error = validateField(name, value);
    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    // Validate all fields before submission
    const newErrors = {};
    let hasErrors = false;

    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      newErrors[key] = error;
      if (error) hasErrors = true;
    });

    setErrors(newErrors);

    if (hasErrors) {
      toast.error("Please fix all validation errors before submitting");
      return;
    }

    try {
      let orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee,
      };

      switch (method) {
        case "cod":
          const response = await axios.post(
            `${backendUrl}/api/order/place`,
            orderData,
            { headers: { token } }
          );
          console.log(response.data);

          if (response.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;

        case "stripe":
          const responseStripe = await axios.post(
            `${backendUrl}/api/order/stripe`,
            orderData,
            { headers: { token } }
          );
          if (responseStripe.data.success) {
            const { session_url } = responseStripe.data;
            window.location.replace(session_url);
          } else {
            toast.error(responseStripe.data.message);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        className="flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] border-t"
      >
        {/* -----------Left Side ------------ */}
        <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
          <div className="text-xl sm:text-2xl my-3">
            <Title text1={"DELIVERY"} text2={"INFORMATION"} />
          </div>

          <div className="flex gap-3">
            <div className="w-full">
              <input
                required
                onChange={onChangeHandler}
                name="firstName"
                value={formData.firstName}
                className={`border ${
                  errors.firstName ? "border-red-500" : "border-gray-300"
                } rounded py-1.5 px-3.5 w-full`}
                type="text"
                placeholder="First name"
              />
              {errors.firstName && (
                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
              )}
            </div>

            <div className="w-full">
              <input
                required
                onChange={onChangeHandler}
                name="lastName"
                value={formData.lastName}
                className={`border ${
                  errors.lastName ? "border-red-500" : "border-gray-300"
                } rounded py-1.5 px-3.5 w-full`}
                type="text"
                placeholder="Last name"
              />
              {errors.lastName && (
                <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <input
              required
              onChange={onChangeHandler}
              name="email"
              value={formData.email}
              className={`border ${
                errors.email ? "border-red-500" : "border-gray-300"
              } rounded py-1.5 px-3.5 w-full`}
              type="email"
              placeholder="Email address"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <input
              required
              onChange={onChangeHandler}
              name="street"
              value={formData.street}
              className={`border ${
                errors.street ? "border-red-500" : "border-gray-300"
              } rounded py-1.5 px-3.5 w-full`}
              type="text"
              placeholder="Street"
            />
            {errors.street && (
              <p className="text-red-500 text-xs mt-1">{errors.street}</p>
            )}
          </div>

          <div className="flex gap-3">
            <div className="w-full">
              <input
                required
                onChange={onChangeHandler}
                name="city"
                value={formData.city}
                className={`border ${
                  errors.city ? "border-red-500" : "border-gray-300"
                } rounded py-1.5 px-3.5 w-full`}
                type="text"
                placeholder="City"
              />
              {errors.city && (
                <p className="text-red-500 text-xs mt-1">{errors.city}</p>
              )}
            </div>

            <div className="w-full">
              <input
                required
                onChange={onChangeHandler}
                name="state"
                value={formData.state}
                className={`border ${
                  errors.state ? "border-red-500" : "border-gray-300"
                } rounded py-1.5 px-3.5 w-full`}
                type="text"
                placeholder="State"
              />
              {errors.state && (
                <p className="text-red-500 text-xs mt-1">{errors.state}</p>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-full">
              <input
                required
                onChange={onChangeHandler}
                name="zipcode"
                value={formData.zipcode}
                className={`border ${
                  errors.zipcode ? "border-red-500" : "border-gray-300"
                } rounded py-1.5 px-3.5 w-full`}
                type="text"
                placeholder="Zipcode"
              />
              {errors.zipcode && (
                <p className="text-red-500 text-xs mt-1">{errors.zipcode}</p>
              )}
            </div>

            <div className="w-full">
              <input
                required
                onChange={onChangeHandler}
                name="country"
                value={formData.country}
                className={`border ${
                  errors.country ? "border-red-500" : "border-gray-300"
                } rounded py-1.5 px-3.5 w-full`}
                type="text"
                placeholder="Country"
              />
              {errors.country && (
                <p className="text-red-500 text-xs mt-1">{errors.country}</p>
              )}
            </div>
          </div>

          <div>
            <input
              required
              onChange={onChangeHandler}
              name="phone"
              value={formData.phone}
              className={`border ${
                errors.phone ? "border-red-500" : "border-gray-300"
              } rounded py-1.5 px-3.5 w-full`}
              type="text"
              placeholder="Phone"
            />
            {errors.phone && (
              <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
            )}
          </div>
        </div>

        {/* -----------Right Side ------------ */}
        <div className="mt-8 w-full sm:max-w-[480px]">
          <div className="mt-8 min-w-80">
            <CartTotal />
          </div>

          <div className="mt-12">
            <Title text1={"PAYMENT"} text2={"METHOD"} />

            {/* -------------------Payment Method Selection------------------ */}
            <div className="flex gap-3 flex-col lg:flex-row mt-4">
              {/* Stripe */}
              <div
                onClick={() => setMethod("stripe")}
                className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
              >
                <p
                  className={`min-w-3.5 h-3.5 border rounded-full ${
                    method === "stripe" ? "bg-green-400" : ""
                  }`}
                ></p>
                <img
                  className="h-5 mx-4"
                  src={assets.stripe_logo}
                  alt="Stripe"
                />
              </div>

              {/* Cash on Delivery */}
              <div
                onClick={() => setMethod("cod")}
                className="flex items-center gap-3 border p-2 px-3 cursor-pointer"
              >
                <p
                  className={`min-w-3.5 h-3.5 border rounded-full ${
                    method === "cod" ? "bg-green-400" : ""
                  }`}
                ></p>
                <p className="text-gray-500 text-sm font-medium mx-4">
                  CASH ON DELIVERY
                </p>
              </div>
            </div>

            <div className="w-full text-end mt-8">
              <button
                type="submit"
                className="bg-black text-white px-16 py-3 text-sm"
              >
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}

export default PlaceOrder;