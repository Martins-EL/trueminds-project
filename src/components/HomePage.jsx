import React from "react";
import { Link } from "react-router-dom";
import Chuks from "../assets/Chuks Kitchen.png";
import Food from "../assets/Food-Background.png";
import Search from "../assets/search-icon.png";
import Jollof from "../assets/Jollof Delights.png";
import Swallow from "../assets/Swallow and Soups.png";
import Grills from "../assets/Grills and BBQ.png";
import Sweet from "../assets/Sweet Treats.png";
import Spicy from "../assets/Spicy Tilapia.png";
import Fried from "../assets/Jollof Rice and Fried Chicken.png";
import Yam from "../assets/Pounded Yam and Egusi.png";
import Background from "../assets/Beans Background.png";
import Uparrow from "../assets/Up arrow.png";

function HomePage() {
  return (
    <div className="bg-gray-100 h-1200 w-full  ">
      <nav className="flex flex-row justify-around items-center py-4  bg-white ">
        <div>
          <img src={Chuks} alt="App logo" className=" w-full h-auto " />
        </div>
        <a href="#" className="text-orange-400 font-bold ">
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

      <section>
        <div
          className="h-screen bg-cover bg-center "
          style={{ backgroundImage: `url(${Food})` }}
        >
          <h1 className="text-white text-5xl font-extrabold pt-100 pl-20  ">
            The Heart Of Nigerian Home
            <br /> Cooking
          </h1>
          <h2 className="text-white text-3xl font-extrabold pl-20 mt-15">
            Handcrafted With Passion , Delivered with care.
          </h2>
          <button className="bg-orange-400 ml-20 mt-10 rounded-md py-3 px-10 text-white">
            Discover what's new
          </button>
          <div className=" bg-white w-420 h-15 flex items-center rounded-2xl ml-50 mt-80">
            <img
              src={Search}
              alt="Search icon"
              className="w-6 h-6 ml-4 font-extrabold text-8xl"
            />
            <p className="text-black text-xl pl-10 font-bold ">
              What are you craving for today?
            </p>
          </div>
        </div>
      </section>
      <section>
        <div>
          <p className="font-extrabold text-black text-5xl mt-30 flex justify-center ">
            Popular Categories
          </p>
          <div className="flex flex-row justify-evenly  mt-20 ">
            <div className="w-150 h-120 bg-white rounded-t-3xl">
              <img
                src={Jollof}
                alt="Jollof Delights"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="text-center text-5xl mt-15">Jollof Delights</h1>
            </div>
            <div className="w-150 h-120 bg-white rounded-t-3xl">
              <img
                src={Swallow}
                alt="Swallow and Soups"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="text-center text-5xl mt-15">Swallow and Soups</h1>
            </div>
            <div className="w-150 h-120 bg-white rounded-t-3xl">
              <img
                src={Grills}
                alt="Grills and BBQ"
                className="w-150 h-70 rounded-t-2xl  "
              />
              <h1 className="text-center text-5xl mt-15">Grills and BBQ</h1>
            </div>
          </div>
          <div className="flex flex-row justify-evenly  mt-20 ">
            <div className="w-150 h-120 bg-white rounded-t-3xl">
              <img
                src={Jollof}
                alt="Jollof Delights"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="text-center text-5xl mt-15">Jollof Delights</h1>
            </div>
            <div className="w-150 h-120 bg-white rounded-t-3xl">
              <img
                src={Swallow}
                alt="Swallow and Soups"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="text-center text-5xl mt-15">Swallow and Soups</h1>
            </div>
            <div className="w-150 h-120 bg-white rounded-t-3xl">
              <img
                src={Sweet}
                alt="Sweet Treats"
                className="w-150 h-70 rounded-t-2xl  "
              />
              <h1 className="text-center text-5xl mt-15">Sweet Treats</h1>
            </div>
          </div>
        </div>
        <div>
          <p className="font-extrabold text-black text-5xl mt-30 flex justify-center">
            Chef's Special
          </p>
          <div className="flex flex-row justify-evenly  mt-20 ">
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Spicy}
                alt="Spicy Tilapia"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Spicy Tilapia Pepper Soup
              </h1>
              <p className="ml-5 text-3xl mt-3">
                A comforting and spicy soup with tender tilapia fish, a true
                Nigerian delicacy.
              </p>

              <div className="flex  items-center justify-around gap-70 mt-15">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-2xl px-8 py-3 rounded-md ">
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Jollof}
                alt="Jollof Delights"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Smoked Chicken
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Our signature Jollof rice, cooked to perfection, served with
                succulent fried chicken.
              </p>
              <div className="flex  items-center justify-around gap-70 mt-6">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-2xl px-8 py-3 rounded-md ">
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Jollof}
                alt="Jollof Delights"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Smoked Chicken
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Our signature Jollof rice, cooked to perfection, served with
                succulent fried chicken.
              </p>
              <div className="flex  items-center justify-around gap-70 mt-6">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-2xl px-8 py-3 rounded-md ">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-evenly  mt-20 ">
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Jollof}
                alt="Jollof Delights"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Smoked Chicken
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Our signature Jollof rice, cooked to perfection, served with
                succulent fried chicken.
              </p>
              <div className="flex  items-center justify-around gap-70 mt-6">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-2xl px-8 py-3 rounded-md ">
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fried}
                alt="Fried Chicken"
                className="w-150 h-70 rounded-t-2xl"
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Fried Chicken
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Our signature Jollof rice, cooked to perfection, served with
                succulent fried chicken.
              </p>
              <div className="flex items-center justify-around gap-70 mt-6">
                <p className="text-orange-400 text-2xl">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-2xl px-8 py-3 rounded-md ">
                  Add to Cart
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Yam}
                alt="Pounded Yam and Egusi"
                className="w-150 h-70 rounded-t-2xl"
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Pounded Yam and Egusi Soup
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Rich and savory Egusi soup with assorted meats, paired with
                freshly pounded yam.
              </p>
              <div className="flex  items-center justify-around gap-70 mt-15">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-2xl px-8 py-3 rounded-md ">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div
          className="mt-10 h-200 bg-cover bg-center "
          style={{ backgroundImage: `url(${Background})` }}
        >
          <h1 className="text-white text-5xl font-extrabold pt-60 pl-20  ">
            Introducing Our New Menu Additions!
          </h1>
          <h2 className="text-white text-3xl font-extrabold pl-20 mt-15">
            Explore exciting new dishes, crafted with the freshest
            <br />
            ingredients and authentic Nigerian flavors. Limited time
            <br />
            offer!
          </h2>
          <button className="bg-orange-400 ml-20 mt-10 rounded-md py-3 px-10 text-white">
            Discover what's new
          </button>
          <div className=" bg-white w-420 h-15 flex items-center rounded-2xl ml-50 mt-88"></div>
        </div>
      </section>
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

export default HomePage;
