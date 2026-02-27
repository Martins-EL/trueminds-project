import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MyOrders() {
  return (
    <div className="bg-gray-100 min-h-screen w-full overflow-x-hidden">
      <Navbar activePage="my orders" />

      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 md:py-16">
        <div className="bg-white rounded-xl shadow-sm p-5 sm:p-8">
          <h1 className="text-xl sm:text-2xl font-bold border-b border-gray-200 pb-4 mb-6">
            Order Summary
          </h1>

          {/* Promo code */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Add a Promo Code
            </label>
            <div className="flex gap-3">
              <input
                type="text"
                className="flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                placeholder="Enter code here"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap">
                Apply
              </button>
            </div>
          </div>

          {/* Order lines */}
          <div className="border-b border-gray-200 pb-4 mb-4 space-y-2">
            {[
              { label: "Subtotal", amount: "9,200" },
              { label: "Delivery Fee", amount: "500" },
              { label: "Tax", amount: "200" },
              { label: "Discount", amount: "0" },
            ].map((line, i) => (
              <div
                key={i}
                className="flex justify-between text-sm text-gray-500"
              >
                <span>{line.label}</span>
                <span>&#8358;{line.amount}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="flex justify-between font-bold text-base mb-6">
            <span>Total</span>
            <span>&#8358;9,900</span>
          </div>

          {/* Delivery / Pickup toggle */}
          <div className="flex mb-6">
            <button className="flex-1 bg-orange-500 text-white py-2.5 rounded-l-md text-sm font-semibold">
              Delivery
            </button>
            <button className="flex-1 bg-gray-300 text-gray-700 py-2.5 rounded-r-md text-sm font-semibold hover:bg-gray-400 transition-colors">
              Pick up
            </button>
          </div>

          {/* Special instructions */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Special Instructions for Restaurant
            </label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
              placeholder="E.g. no onion, extra spicy, etc."
            />
          </div>

          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md text-sm transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default MyOrders;
