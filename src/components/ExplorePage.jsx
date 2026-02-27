import React from "react";
import Chuks from "../assets/Chuks Kitchen.png";
import Explore from "../assets/Explore-Page.png";
import Search from "../assets/search-icon.png";
import Fried from "../assets/Jollof Rice and Fried Chicken.png";
import Eba from "../assets/Eba & Egusi Soup(Goat Meat).png";
import Pounded from "../assets/Pounded Yam and Edikaikong.png";
import Peppered from "../assets/Peppered Snail.png";
import Grilled from "../assets/Grilled Tilapia Fish.png";
import Smoked from "../assets/Jollof Rice & Smoked Fish.png";
import Amala from "../assets/Amala with Gbegiri & Ewedu.png";
import Fufu from "../assets/Fufu & Okra Soup.png";
import Uparrow from "../assets/Up arrow.png";

function ExplorePage() {
  return (
    <div className="bg-gray-100 w-full">
      <nav className="flex flex-row justify-around items-center py-4  bg-white ">
        <div>
          <img src={Chuks} alt="App logo" className=" w-full h-auto " />
        </div>
        <a href="/" className="text-orange-400 font-bold ">
          Home
        </a>
        <a href="#" className="font-bold ">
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
          className="h-150 bg-cover bg-center"
          style={{ backgroundImage: `url(${Explore})` }}
        >
          <h1 className="text-white text-5xl pt-60 pl-30  font-extrabold">
            Chuks Kitchen
          </h1>
          <h2 className="text-white text-3xl pl-30 font-extrabold ">
            {" "}
            Chuks Kitchen Nigeian Home Cooking 4.8 (1.2K).{" "}
          </h2>
        </div>
        <li className="bg-white p-3 m-18 text-3xl flex flex-col gap-3 rounded-md">
          <ul className="mb-3 font-bold">Menu Categories</ul>
          <ul>Popular</ul>
          <ul>Jollof Rice & Entrees</ul>
          <ul>Swallow &Soups</ul>
          <ul>Grills and Sides</ul>
          <ul>Beverages</ul>
          <ul>Desserts</ul>
        </li>
      </section>
      <section>
        <div>
          <p className="font-extrabold text-black text-5xl mt-30 ml-18">
            Popular
          </p>
          <div className="flex flex-row justify-evenly  mt-20 ">
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fried}
                alt="Jollof Rice and Fried Chicken"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Fried Chicken
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Our signature Jollof rice, served with crispy fried chicken and
                plantain.
              </p>

              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-3xl gap-100p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Eba}
                alt="Eba & Egusi Soup(Goat Meat)"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Eba & Egusi Soup(Goat Meat)
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Hearty Egusi soup with tender goat meat, served with soft Eba.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-3xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Pounded}
                alt="Pounded Yam and Edikaikong"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Pounded Yam and Edikaikong
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Traditional pounded yam with rich, leafy Edikaikong soup.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;3800</p>
                <button className="text-white bg-orange-400 text-2xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-evenly  mt-16 ">
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Amala}
                alt="Amala with Gbegiri & Ewedu"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Amala with Gbegiri & Ewedu
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Classic Amala served with Gbegiri (beans) and Ewedu (jute leaf)
                soup.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;2500</p>
                <button className="text-white bg-orange-400 text-2xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Grilled}
                alt="Grilled Tilapia Fish"
                className="w-150 h-70 rounded-t-2xl  "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Grilled Tilapia Fish
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Whole grilled tilapia seasoned with our special spices.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;4500</p>
                <button className="text-white bg-orange-400 text-3xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fried}
                alt="Fried Chicken"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Fried Chicken
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Our signature Jollof rice, served with crispy fried chicken and
                plantain.
              </p>
              <div className="flex items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-3xl  p-3 rounded-full w-10 h-10 flex items-center    ">
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="font-extrabold text-black text-5xl mt-30 ml-18">
            Jollof Rice & Entrees
          </p>
          <div className="flex flex-row justify-evenly  mt-16 ">
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Smoked}
                alt="Jollof Rice and Smoked Fish"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Jollof Rice and Smoked Fish
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Flavorful jollof rice served with perfectly smoked fish.
              </p>

              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-3xl gap-100p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fried}
                alt="Jollof Rice and Fried Chicken"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Party Jollof Rice (Veg)
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Vegetarian party jollof, full of rich flavors.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-25">
                <p className="text-orange-400 text-2xl ">&#8358;2800</p>
                <button className="text-white bg-orange-400 text-3xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fried}
                alt="Jollof Rice and Fried Chicken"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Party Jollof Rice (Veg)
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Vegetarian party jollof, full of rich flavors.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-25">
                <p className="text-orange-400 text-2xl ">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-3xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-evenly  mt-20 ">
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Amala}
                alt="Amala with Gbegiri & Ewedu"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">
                Amala with Gbegiri & Ewedu
              </h1>
              <p className="ml-5 text-3xl mt-3">
                Classic Amala served with Gbegiri (beans) and Ewedu (jute leaf)
                soup.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;3100</p>
                <button className="text-white bg-orange-400 text-2xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center ">
                  +
                </button>
              </div>
            </div>

            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fufu}
                alt="Fufu & Okra Soup"
                className="w-150 h-70 rounded-t-2xl  "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">Fufu & Okra Soup</h1>
              <p className="ml-5 text-3xl mt-3">
                Light Fufu served with fresh okra soup and tilapia fish.
              </p>
              <div className="flex  items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl ">&#8358;3300</p>
                <button className="text-white bg-orange-400 text-3xl gap-100 p-3 rounded-full w-10 h-10 flex items-center justify-center">
                  +
                </button>
              </div>
            </div>
            <div className="w-150 h-150 bg-white rounded-t-3xl">
              <img
                src={Fufu}
                alt="Fufu & Okra Soup"
                className="w-150 h-70 rounded-t-2xl "
              />
              <h1 className="ml-5 text-4xl mt-5 font-bold">Fufu & Okra Soup</h1>
              <p className="ml-5 text-3xl mt-3">
                Light Fufu served with fresh okra soup and tilapia fish.
              </p>
              <div className="flex items-center justify-around gap-100 mt-16">
                <p className="text-orange-400 text-2xl">&#8358;3500</p>
                <button className="text-white bg-orange-400 text-3xl  p-3 rounded-full w-10 h-10 flex items-center    ">
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer>
        <div className="bg-amber-950 h-140 mt-20">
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

export default ExplorePage;
