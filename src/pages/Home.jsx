import React from "react";
import { motion } from "framer-motion";
import { Flame, ChevronRight } from "lucide-react";
import { DISHES } from "../data/dishes";
import DishCard from "../components/DishCard";
import Skeleton from "../components/Skeleton";

export default function Home({ dark, navigate, loading }) {
  const popular = DISHES.filter((d) => d.popular);
  const offers = DISHES.filter((d) => d.offerPrice);

  return (
    <div className="px-5 lg:px-12 lg:max-w-full pb-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-3xl overflow-hidden mt-1"
      >
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80&auto=format&fit=crop"
          alt="Good food"
          className="w-full h-44 lg:h-64 object-cover"
        />
        <div
          className={`absolute inset-0 ${
            dark
              ? "bg-gradient-to-t from-black/70 via-black/10 to-transparent"
              : "bg-gradient-to-t from-white/10 via-transparent to-transparent"
          }`}
        />
      </motion.div>

      <p className="text-orange-600 text-sm font-semibold mt-5 flex items-center gap-1">
        Delicious meals, made with love <span>♥</span>
      </p>
      <h1
        className={`text-3xl lg:text-4xl font-extrabold mt-1 leading-tight ${
          dark ? "text-gray-50" : "text-gray-900"
        }`}
      >
        Good Food
        <br />
        Great Mood
      </h1>
      <p className={`mt-3 text-sm lg:text-base leading-relaxed ${dark ? "text-gray-400" : "text-gray-500"}`}>
        Explore our mouthwatering dishes made from the freshest ingredients.
      </p>
      <button
        onClick={() => navigate("menu")}
        className="mt-4 bg-orange-600 hover:bg-orange-700 transition-colors text-white font-semibold px-5 py-3 rounded-full flex items-center gap-2"
      >
        Explore Menu <ChevronRight size={16} />
      </button>

      <div className="flex items-center justify-between mt-8 mb-3">
        <h2 className={`font-bold text-lg lg:text-xl ${dark ? "text-gray-50" : "text-gray-900"}`}>
          Popular Dishes
        </h2>
        <button
          onClick={() => navigate("menu")}
          className="text-orange-600 text-sm font-semibold"
        >
          View all
        </button>
      </div>
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          <Skeleton dark={dark} className="h-36" />
          <Skeleton dark={dark} className="h-36" />
          <Skeleton dark={dark} className="h-36" />
          <Skeleton dark={dark} className="h-36" />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {popular.map((dish) => (
            <DishCard key={dish.id} dish={dish} dark={dark} onClick={() => navigate("detail", dish)} />
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 mt-8 mb-3">
        <Flame size={18} className="text-orange-600" />
        <h2 className={`font-bold text-lg lg:text-xl ${dark ? "text-gray-50" : "text-gray-900"}`}>
          Special Offers
        </h2>
      </div>
      <div className="flex flex-col lg:grid lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {offers.map((dish) => (
          <DishCard key={dish.id} dish={dish} dark={dark} wide onClick={() => navigate("detail", dish)} />
        ))}
      </div>
    </div>
  );
}
