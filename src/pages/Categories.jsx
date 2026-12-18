import React from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed } from "lucide-react";
import { DISHES } from "../data/dishes";
import { CATEGORIES } from "../data/categories";

export default function Categories({ dark, navigate }) {
  const counts = (name) => DISHES.filter((d) => d.category === name).length;

  return (
    <div className="px-5 lg:px-12 pb-6">
      <h1 className={`text-2xl lg:text-3xl font-extrabold text-center mt-1 ${dark ? "text-gray-50" : "text-gray-900"}`}>
        Categories
      </h1>
      <div className="flex justify-center text-orange-600 mb-5">
        <UtensilsCrossed size={16} />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {CATEGORIES.map((cat) => (
          <motion.button
            whileTap={{ scale: 0.96 }}
            key={cat.name}
            onClick={() => navigate("menu", null, cat.name)}
            className="text-left"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-28 object-cover rounded-2xl"
            />
            <p className={`font-semibold mt-2 ${dark ? "text-gray-100" : "text-gray-900"}`}>
              {cat.name}
            </p>
            <p className={`text-xs ${dark ? "text-gray-500" : "text-gray-400"}`}>
              {counts(cat.name)} Dishes
            </p>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
