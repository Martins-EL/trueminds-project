import React from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import Chuks from "../assets/Chuks Kitchen.png";
import Gmail from "../assets/Message icon.png";
import signin from "../assets/SignIn-BackgroundImage.png";
import Chrome from "../assets/Chrome icon.png";
import Facebook from "../assets/Facebook icon.png";
import Padlock from "../assets/Padlock icon.png";
import Hide from "../assets/PasswordHide.png";
import Call from "../assets/Call.png";

function SignUp() {
  return (
    <div className="bg-gray-100 min-h-screen w-full overflow-x-hidden">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left image panel — hidden on mobile */}
        <div
          className="hidden lg:flex lg:w-1/2 bg-cover bg-center flex-col items-center justify-center"
          style={{ backgroundImage: `url(${signin})` }}
        >
          <div className="bg-black/30 w-full h-full flex flex-col items-center justify-center px-8">
            <h1 className="text-white text-4xl xl:text-5xl font-extrabold text-center">
              Chuks Kitchen
            </h1>
            <p className="text-white text-base xl:text-lg text-center mt-4 max-w-sm leading-relaxed">
              Your journey to delicious, authentic Nigerian meals starts here.
              Sign up or log in to order your favorites today!
            </p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-10 lg:py-0">
          <div className="w-full max-w-md">
            {/* Logo */}
            <div className="flex flex-col items-center mb-8">
              <img
                src={Chuks}
                alt="Chuks Kitchen"
                className="h-8 w-auto mb-3"
              />
              <h2 className="font-bold text-xl sm:text-2xl">
                Create your Account
              </h2>
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <div className="flex items-center border border-gray-300 rounded-md px-3 py-2.5">
                <img src={Gmail} alt="" className="w-5 h-5 mr-3 opacity-60" />
                <input
                  type="email"
                  placeholder="name@gmail.com"
                  className="flex-1 text-sm outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1.5">
                Phone Number
              </label>
              <div className="flex items-center border border-gray-300 rounded-md px-3 py-2.5">
                <img src={Call} alt="" className="w-5 h-5 mr-3 opacity-60" />
                <input
                  type="tel"
                  placeholder="9023018961"
                  className="flex-1 text-sm outline-none bg-transparent"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1.5">
                Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-md px-3 py-2.5">
                <img src={Padlock} alt="" className="w-5 h-5 mr-3 opacity-60" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="flex-1 text-sm outline-none bg-transparent"
                />
                <button type="button" className="ml-2">
                  <img
                    src={Hide}
                    alt="Toggle visibility"
                    className="w-5 h-5 opacity-60"
                  />
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1.5">
                Confirm Password
              </label>
              <div className="flex items-center border border-gray-300 rounded-md px-3 py-2.5">
                <img src={Padlock} alt="" className="w-5 h-5 mr-3 opacity-60" />
                <input
                  type="password"
                  placeholder="••••••••"
                  className="flex-1 text-sm outline-none bg-transparent"
                />
                <button type="button" className="ml-2">
                  <img
                    src={Hide}
                    alt="Toggle visibility"
                    className="w-5 h-5 opacity-60"
                  />
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 mb-6 cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-orange-500"
              />
              <span className="text-sm text-blue-800 font-semibold">
                I agree to the Terms & Conditions and Privacy Policy
              </span>
            </label>

            <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-md transition-colors">
              Continue
            </button>

            <p className="text-center text-sm text-gray-400 my-5">
              or continue with
            </p>

            {/* Social buttons */}
            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-md py-2.5 hover:bg-gray-50 transition-colors">
                <img src={Chrome} alt="" className="w-6 h-6" />
                <span className="text-sm font-medium">
                  Continue with Google
                </span>
              </button>
              <button className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-md py-2.5 hover:bg-gray-50 transition-colors">
                <img src={Facebook} alt="" className="w-6 h-6" />
                <span className="text-sm font-medium">
                  Continue with Facebook
                </span>
              </button>
            </div>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <Link
                to="/signin"
                className="text-blue-800 font-semibold hover:underline"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default SignUp;
