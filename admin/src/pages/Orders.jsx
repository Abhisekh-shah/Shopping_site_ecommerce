import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";

function Orders({ token }) {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      return null;
    }
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  const statusHandler = async (e, orderId) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/order/status`,
        { orderId, status: e.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };
  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h3 className="text-2xl font-semibold mb-6">Order Page</h3>
      <div className="space-y-6">
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Left: Order Items & Address */}
            <div className="flex gap-4">
              <img
                src={assets.parcel_icon}
                alt=""
                className="w-14 h-14 object-contain"
              />
              <div className="text-sm">
                <div className="font-medium text-gray-800">
                  {order.items.map((item, index) => {
                    if (index === order.items.length - 1) {
                      return (
                        <p key={index}>
                          {item.name} x {item.quantity}{" "}
                          <span className="text-gray-500">({item.size})</span>
                        </p>
                      );
                    } else {
                      return (
                        <p key={index}>
                          {item.name} x {item.quantity}{" "}
                          <span className="text-gray-500">({item.size})</span>,
                        </p>
                      );
                    }
                  })}
                </div>
                <p className="font-semibold mt-2">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <div className="text-gray-600 text-xs leading-5">
                  <p>{order.address.street},</p>
                  <p>
                    {order.address.state},{order.address.country},{" "}
                    {order.address.zipcode}
                  </p>
                </div>
                <p className="text-gray-500 text-xs mt-1">
                  📞 {order.address.phone}
                </p>
              </div>
            </div>

            {/* Middle: Order Info */}
            <div className="flex flex-col justify-center space-y-1 text-sm">
              <p>
                <span className="font-semibold">Items:</span>{" "}
                {order.items.length}
              </p>
              <p>
                <span className="font-semibold">Method:</span>{" "}
                {order.paymentMethod}
              </p>
              <p>
                <span className="font-semibold">Payment:</span>{" "}
                <span
                  className={order.payment ? "text-green-600" : "text-red-600"}
                >
                  {order.payment ? "Done" : "Pending"}
                </span>
              </p>
              <p>
                <span className="font-semibold">Date:</span>{" "}
                {new Date(order.date).toLocaleDateString()}
              </p>
            </div>

            {/* Right: Amount & Status */}
            <div className="flex flex-col justify-between items-end text-sm">
              <p className="text-lg font-bold text-gray-800">
                {currency}
                {order.amount}
              </p>
              <select
                value={order.status}
                onChange={(e) => statusHandler(e, order._id)}
                className="mt-3 border rounded-lg p-2 w-full md:w-auto focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for delivery">Out for delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Orders;
