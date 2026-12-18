import React, { useState } from "react";
import { motion } from "framer-motion";
import { DISHES } from "../data/dishes";
import Chip from "../components/Chip";

const CATS = ["All", "Main Dishes", "Drinks", "Desserts"];

export default function Gallery({ dark, navigate }) {
  const [category, setCategory] = useState("All");
  const filtered = DISHES.filter((d) => category === "All" || d.category === category);

  return (
    <div className="px-5 lg:px-12 pb-6">
      <h1 className={`text-2xl lg:text-3xl font-extrabold text-center mt-1 ${dark ? "text-gray-50" : "text-gray-900"}`}>
        Our Gallery
      </h1>
      <div className="flex gap-2 overflow-x-auto mt-4 pb-1 no-scrollbar justify-center">
        {CATS.map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)} dark={dark}>
            {c}
          </Chip>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-4">
        {filtered.map((dish, i) => (
          <motion.button
            key={dish.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: (i % 6) * 0.05 }}
            onClick={() => navigate("detail", dish)}
            className="relative rounded-2xl overflow-hidden"
          >
            <img src={dish.image} alt={dish.name} className="w-full h-32 lg:h-40 object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-2">
              <p className="text-white text-xs font-semibold truncate">{dish.name}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}
