import React from "react";
import { Link } from "react-router-dom";
import Chuks from "../assets/Chuks Kitchen.png";
import Uparrow from "../assets/Up arrow.png";

function MyOrders() {
  return (
    <div className="bg-gray-100 h-230 w-full ">
      <nav className="flex flex-row justify-around items-center py-4  bg-white ">
        <div>
          <img src={Chuks} alt="App logo" className=" w-full h-auto " />
        </div>
        <a href="/" className="text-orange-400 font-bold ">
          Home
        </a>
        <a href="explore" className="font-bold ">
          Explore
        </a>
        <a href="myorders" className="font-bold ">
          My Orders
        </a>
        <a href="#" className="font-bold ">
          Account
        </a>
        <button
          onClick={() => (window.location.href = "/signin")}
          className="bg-orange-400 px-10 py-2 rounded-md text-white"
        >
          Login
        </button>
      </nav>

      <div className=" bg-white h-170 w-150 ml-190 mt-20">
        <h1 className="text-3xl font-bold  border-b border-gray-200 m-4 pb-4 pt-6">
          Order Summary
        </h1>
        <div className="flex flex-row justify-evenly ">
          <div className="mb-4">
            <label className=" mb-2 font-medium text-xl  ml-4">
              Add a Promo Code
            </label>

            <input
              type="text"
              name="name"
              className="w-100 border border-gray-300 rounded-md p-2 ml-4 mt-5 focus:outline-none focus:border-blue-500"
              placeholder="Enter code here"
            />
          </div>
          <button className="bg-orange-400 w-50 h-10 rounded-md text-white mt-12 mr-4">
            Login
          </button>
        </div>
        <div className="  border-b border-gray-200 m-4 pb-1 ">
          <div className="flex flex-row justify-around gap-110 font-medium text-gray-500">
            <h1>Subtotal</h1>
            <p>&#8358;9200 </p>
          </div>
          <div className="flex flex-row justify-around gap-107 font-medium text-gray-500">
            <h1>Delivery Fee</h1>
            <p>&#8358;500 </p>
          </div>
          <div className="flex flex-row justify-around gap-114 font-medium text-gray-500">
            <h1>Subtotal</h1>
            <p>&#8358;200 </p>
          </div>
          <div className="flex flex-row justify-around gap-117 font-medium text-gray-500">
            <h1>Subtotal</h1>
            <p>&#8358;0 </p>
          </div>
        </div>
        <div className="flex flex-row justify-around gap-110 font-bold text-gray-500">
          <h1>Total</h1>
          <p>&#8358;9900 </p>
        </div>
        <div className="flex flex-row justify-center ">
          <button className="bg-orange-400 w-72 h-10 rounded-l-md text-white mt-8 ">
            Delivery
          </button>
          <button className="bg-gray-400 w-72 h-10 rounded-r-md text-white mt-8 ">
            Pick up
          </button>
        </div>
        <div className="mb-4 mt-4">
          <label className=" mb-2  font-medium text-xl mt-3  ml-4">
            Special Instructions for Restaurant
          </label>

          <input
            type="text"
            name="name"
            className="w-143 h-20 border border-gray-300 rounded-md p-2 ml-4 mt-2 focus:outline-none focus:border-blue-500"
            placeholder="E.g no onion, food is too spicy, food is too hot, food is tasty"
          />
        </div>
        <button className="bg-orange-400 w-xl h-10 rounded-md text-white mt-8 ml-4 ">
          Proceed to CheckOut
        </button>
      </div>
      <footer>
        <div className="bg-amber-950 h-140 w-full mt-20  ">
          <div className="flex flex-row justify-around pt-15  ">
            <div>
              <img src={Chuks} alt="App logo" className="w-60 h-10" />
              <p className="text-white font-light text-4xl mt-1 w-80">
                Bringing the authentic flavors of Nigerian home cooking to your
                table, with passion and care.
              </p>
            </div>

            <div className="flex flex-col gap-5 ">
              <h1 className="text-3xl font-light  text-white">Quick Links</h1>
              <a href="#" className="text-white font-light">
                Home
              </a>
              <a href="#" className="text-white font-light">
                Explore
              </a>
              <a href="#" className="text-white font-light">
                My Orders
              </a>
              <a href="#" className="text-white font-light">
                Account
              </a>
              <a href="#" className="text-white font-light">
                Contact
              </a>
            </div>
            <div className="flex flex-col gap-5  ">
              <h1 className="text-3xl font-light  text-white">Contact Us</h1>
              <p className="text-white font-light">+234 801 234 5678</p>
              <p className="text-white font-light">hello@chukskitchen.com</p>
              <p className="text-white font-light">
                123 Taste Blvd, Lagos, Nigeria
              </p>
            </div>
            <div className="flex flex-col gap-5  ">
              <a href="#" className="text-white font-light">
                Facebook
              </a>
              <a href="#" className="text-white font-light">
                Twitter
              </a>
              <a href="#" className="text-white font-light">
                LinkedIn
              </a>
              <a href="#" className="text-white font-light">
                Instagram
              </a>
            </div>
          </div>
          <div flex className="flex flex-row ml-43 items-center gap-400">
            <p className="text-white  mt-20">
              &copy; 2024 Chuks Kitchen. All rights reserved.
            </p>
            <img
              src={Uparrow}
              alt="Up arrow icon"
              className="w-13 h-13  mt-20 font-extrabold text-8xl"
            />
          </div>
        </div>
      </footer>
    </div>
  );
}
export default MyOrders;
