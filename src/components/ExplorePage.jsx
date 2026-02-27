import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Explore from "../assets/Explore-Page.png";
import Fried from "../assets/Jollof Rice and Fried Chicken.png";
import Eba from "../assets/Eba & Egusi Soup(Goat Meat).png";
import Pounded from "../assets/Pounded Yam and Edikaikong.png";
import Peppered from "../assets/Peppered Snail.png";
import Grilled from "../assets/Grilled Tilapia Fish.png";
import Smoked from "../assets/Jollof Rice & Smoked Fish.png";
import Amala from "../assets/Amala with Gbegiri & Ewedu.png";
import Fufu from "../assets/Fufu & Okra Soup.png";

const menuCategories = [
  "Popular",
  "Jollof Rice & Entrees",
  "Swallow & Soups",
  "Grills & Sides",
  "Beverages",
  "Desserts",
];

const sections = [
  {
    title: "Popular",
    items: [
      {
        name: "Jollof Rice & Fried Chicken",
        img: Fried,
        desc: "Our signature Jollof rice, served with crispy fried chicken and plantain.",
        price: "3,500",
      },
      {
        name: "Eba & Egusi Soup (Goat Meat)",
        img: Eba,
        desc: "Hearty Egusi soup with tender goat meat, served with soft Eba.",
        price: "3,500",
      },
      {
        name: "Pounded Yam & Edikaikong",
        img: Pounded,
        desc: "Traditional pounded yam with rich, leafy Edikaikong soup.",
        price: "3,800",
      },
      {
        name: "Peppered Snail",
        img: Peppered,
        desc: "Spicy and savory peppered snail, perfect as a starter.",
        price: "2,500",
      },
      {
        name: "Grilled Tilapia Fish",
        img: Grilled,
        desc: "Whole grilled tilapia seasoned with our special spices.",
        price: "4,500",
      },
      {
        name: "Jollof Rice & Fried Chicken",
        img: Fried,
        desc: "Our signature Jollof rice, served with crispy fried chicken and plantain.",
        price: "3,500",
      },
    ],
  },
  {
    title: "Jollof Rice & Entrees",
    items: [
      {
        name: "Jollof Rice & Smoked Fish",
        img: Smoked,
        desc: "Flavorful jollof rice served with perfectly smoked fish.",
        price: "3,500",
      },
      {
        name: "Party Jollof Rice (Veg)",
        img: Fried,
        desc: "Vegetarian party jollof, full of rich flavors.",
        price: "2,800",
      },
      {
        name: "Party Jollof Rice (Veg)",
        img: Fried,
        desc: "Vegetarian party jollof, full of rich flavors.",
        price: "3,500",
      },
    ],
  },
  {
    title: "Swallow & Soups",
    items: [
      {
        name: "Amala with Gbegiri & Ewedu",
        img: Amala,
        desc: "Classic Amala served with Gbegiri (beans) and Ewedu (jute leaf) soup.",
        price: "3,100",
      },
      {
        name: "Fufu & Okra Soup (Fish)",
        img: Fufu,
        desc: "Light Fufu served with fresh okra soup and tilapia fish.",
        price: "3,300",
      },
      {
        name: "Fufu & Okra Soup (Fish)",
        img: Fufu,
        desc: "Light Fufu served with fresh okra soup and tilapia fish.",
        price: "3,500",
      },
    ],
  },
];

function ExplorePage() {
  const [activeCategory, setActiveCategory] = useState("Popular");

  return (
    <div className="bg-gray-100 min-h-screen w-full overflow-x-hidden">
      <Navbar activePage="explore" />

      {/* Hero Banner */}
      <section
        className="relative h-36 sm:h-44 md:h-56 lg:h-64 bg-cover bg-center flex items-end"
        style={{ backgroundImage: `url(${Explore})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 max-w-7xl mx-auto w-full">
          <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl font-extrabold">
            Chuks Kitchen
          </h1>
          <p className="text-white text-xs sm:text-sm lg:text-base font-medium mt-1 opacity-90">
            Chuks Kitchen Nigerian Home Cooking 4.8 (1.2k)
          </p>
        </div>
      </section>

      {/* Menu Categories — vertical list matching Figma */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 md:mt-8">
        <div className="bg-white rounded-lg p-5 sm:p-6 shadow-sm">
          <h3 className="font-bold text-base sm:text-lg mb-4">
            Menu Categories
          </h3>
          <div className="flex flex-col gap-1">
            {menuCategories.map((cat, i) => (
              <button
                key={i}
                onClick={() => setActiveCategory(cat)}
                className={`text-left text-sm sm:text-base px-4 py-2.5 rounded-md transition-all ${
                  activeCategory === cat
                    ? "border-l-4 border-orange-500 bg-orange-50 text-orange-600 font-semibold pl-3"
                    : "text-gray-700 hover:bg-gray-50 hover:text-orange-500 pl-4"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Food Sections */}
      {sections.map((section, sIdx) => (
        <section
          key={sIdx}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold mb-6 md:mb-8">
            {section.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {section.items.map((item, i) => (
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
                  <h3 className="font-bold text-base sm:text-lg">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                    {item.desc}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-orange-500 font-bold text-sm sm:text-base">
                      &#8358;{item.price}
                    </p>
                    <button className="bg-orange-500 hover:bg-orange-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-xl font-bold transition-colors">
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      <Footer />
    </div>
  );
}

export default ExplorePage;
