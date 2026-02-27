import React from "react";
import { Link } from "react-router-dom";
import Chuks from "../assets/Chuks Kitchen.png";
import Gmail from "../assets/Message icon.png";
import signin from "../assets/SignIn-BackgroundImage.png";
import Chrome from "../assets/Chrome icon.png";
import Facebook from "../assets/Facebook icon.png";
import Padlock from "../assets/Padlock icon.png";
import Hide from "../assets/PasswordHide.png";
import Uparrow from "../assets/Up arrow.png";
function SignIn() {
  return (
    <div className="bg-gray-100 h-230 w-full ">
      <div className="flex flex-row ">
        <div
          className="h-212 w-300 bg-cover bg-center "
          style={{ backgroundImage: `url(${signin})` }}
        >
          <div className="flex flex-col items-center ">
            <h1 className="text-white text-5xl text-center font-extrabold pt-100   ">
              Chuks Kitchen
            </h1>
            <h2 className="text-white h-10 w-100 text-xl text-center font-bold  mt-15 ">
              Your journey to delicious, authentic Nigerian meals starts here.
              Sign up or log in to order your favorites today!
            </h2>
          </div>
        </div>
        <div className="h-212 w-250  bg-gray-100 flex flex-col  items-center  ">
          <div className="flex flex-col items-center gap-3 mt-20 ">
            <h1>
              <img src={Chuks} alt="App logo" className=" w-50 h-10 " />
            </h1>
            <p className="font-bold text-3xl font-inter ">Login your Account</p>
          </div>
          <div className="mb-4 mt-4 flex flex-col">
            <label className=" mb-2  font-medium text-xl mt-3  ml-4">
              Email or Phone Number
            </label>
            <div className="w-143 h-15 border border-gray-300 rounded-md p-2 ml-4 mt-1 flex items-center ">
              <p>
                <img src={Gmail} alt="App logo" className=" w-5 h-5 mr-5 " />
              </p>
              <input
                type="text"
                name="name"
                className="w-143"
                placeholder="name@gmail.com"
              />
            </div>
          </div>
          <div className="mb-4 mt-4 flex flex-col">
            <label className=" mb-2  font-medium text-xl mt-1 ml-4">
              Password
            </label>
            <div className="w-143 h-15 border border-gray-300 rounded-md p-2 ml-4 mt-1 flex items-center ">
              <p>
                <img
                  src={Padlock}
                  alt="Padlock icon"
                  className=" w-5 h-5 mr-5 "
                />
              </p>
              <input
                type="text"
                name="name"
                className="w-143"
                placeholder="********"
              />
              <p>
                <img src={Hide} alt="App logo" className=" w-5 h-5 mr-10 " />
              </p>
            </div>
            <p className="ml-115 mt-2 text-blue-900 font-bold">
              Forgot password?
            </p>
            <button className="bg-orange-400 w-143 h-15 rounded-md text-white mt-8 ml-4 ">
              Continue
            </button>
            <p className="ml-60 mt-2 font-extralight mb-6">or continue with</p>
            <div className="w-143 h-12 border border-gray-300 rounded-md p-2 ml-4 mt-1 flex justify-center items-center">
              <p>
                <img
                  src={Chrome}
                  alt="Chrome logo"
                  className=" w-10 h-10 mr-1 "
                />
              </p>
              <h1>Continue with Google</h1>
            </div>
            <div className="w-143 h-12 border border-gray-300 rounded-md p-2 ml-4 mt-1 flex justify-center items-center">
              <p>
                <img
                  src={Facebook}
                  alt="Facebook logo"
                  className=" w-10 h-10 mr-1 "
                />
              </p>
              <h1>Continue with Facebook</h1>
            </div>
            <p className="ml-40 mt-2 font-extralight mb-6">
              Don't have an account?
              <a href="/signup" className="text-blue-900 font-bold mb-3 ml-2">
                Create an account
              </a>
            </p>
          </div>
        </div>
      </div>
      <footer>
        <div className="bg-amber-950 h-140">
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

export default SignIn;
