import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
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

const categories = [
  { name: "Jollof Delights", img: Jollof },
  { name: "Swallow & Soups", img: Swallow },
  { name: "Grills & BBQ", img: Grills },
  { name: "Sweet Treats", img: Sweet },
  { name: "Jollof Delights", img: Jollof },
  { name: "Jollof Delights", img: Jollof },
];

const specials = [
  {
    name: "Spicy Tilapia Pepper Soup",
    img: Spicy,
    desc: "A comforting and spicy soup with tender tilapia fish, a true Nigerian delicacy.",
    price: "3,500",
  },
  {
    name: "Jollof Rice & Smoked Chicken",
    img: Jollof,
    desc: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken.",
    price: "3,500",
  },
  {
    name: "Jollof Rice & Smoked Chicken",
    img: Jollof,
    desc: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken.",
    price: "3,500",
  },
  {
    name: "Jollof Rice & Smoked Chicken",
    img: Jollof,
    desc: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken.",
    price: "3,500",
  },
  {
    name: "Jollof Rice & Fried Chicken",
    img: Fried,
    desc: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken.",
    price: "3,500",
  },
  {
    name: "Pounded Yam & Egusi Soup",
    img: Yam,
    desc: "Rich and savory Egusi soup with assorted meats, paired with freshly pounded yam.",
    price: "3,500",
  },
];

function HomePage() {
  return (
    <div className="bg-gray-100 min-h-screen w-full overflow-x-hidden">
      <Navbar activePage="home" />

      {/* Hero Section */}
      <section className="relative">
        <div
          className="relative h-[60vh] sm:h-[70vh] lg:h-[85vh] bg-cover bg-center flex items-center"
          style={{ backgroundImage: `url(${Food})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative z-10 px-6 sm:px-10 lg:px-20 max-w-7xl mx-auto w-full">
            <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              The Heart of Nigerian Home
              <br /> Cooking
            </h1>
            <p className="text-white text-lg sm:text-xl lg:text-2xl font-semibold mt-4">
              Handcrafted with passion, delivered with care.
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 mt-6 rounded-md py-3 px-8 text-white font-semibold text-sm sm:text-base transition-colors">
              Discover what's new
            </button>
          </div>
        </div>

        {/* Search bar — overlaps the hero bottom edge */}
        <div className="relative z-10 -mt-7 px-6 sm:px-10 lg:px-20 max-w-7xl mx-auto w-full">
          <div className="bg-white max-w-xl mx-auto flex items-center rounded-2xl px-4 py-3 shadow-lg">
            <img
              src={Search}
              alt="Search"
              className="w-5 h-5 mr-3 opacity-60"
            />
            <input
              type="text"
              placeholder="What are you craving for today?"
              className="flex-1 text-gray-700 text-sm sm:text-base outline-none bg-transparent"
            />
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-center mb-10 md:mb-16">
          Popular Categories
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-32 sm:h-40 lg:h-48 object-cover"
              />
              <p className="text-center text-sm sm:text-base lg:text-lg font-semibold py-3 sm:py-4">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chef's Specials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 md:pb-20">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-center mb-10 md:mb-16">
          Chef's Specials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {specials.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-40 sm:h-44 lg:h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-base sm:text-lg">{item.name}</h3>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                  {item.desc}
                </p>
                <div className="flex items-center justify-between mt-4">
                  <p className="text-orange-500 font-bold text-sm sm:text-base">
                    &#8358;{item.price}
                  </p>
                  <button className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-5 py-2 rounded-md transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* New Menu Banner */}
      <section
        className="bg-cover bg-center"
        style={{ backgroundImage: `url(${Background})` }}
      >
        <div className="bg-black/40 px-6 sm:px-10 lg:px-20 py-16 md:py-24">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-extrabold">
              Introducing Our New Menu Additions!
            </h2>
            <p className="text-white text-base sm:text-lg lg:text-xl mt-4 max-w-2xl leading-relaxed">
              Explore exciting new dishes, crafted with the freshest ingredients
              and authentic Nigerian flavors. Limited time offer!
            </p>
            <button className="bg-orange-500 hover:bg-orange-600 mt-6 rounded-md py-3 px-8 text-white font-semibold text-sm sm:text-base transition-colors">
              Discover what's new
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default HomePage;
