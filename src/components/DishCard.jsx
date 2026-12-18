// spaghimport React from "react";
import { motion } from "framer-motion";
import { naira } from "../utils/format";

export default function DishCard({ dish, dark, onClick, wide }) {
  const onOffer = !!dish.offerPrice;
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className={`text-left rounded-2xl overflow-hidden ${
        dark ? "bg-neutral-900" : "bg-white"
      } ${wide ? "flex gap-3 items-center p-2" : "shadow-sm"}`}
      style={!wide ? { boxShadow: dark ? "none" : "0 2px 10px rgba(0,0,0,0.05)" } : {}}
    >
      <div className={wide ? "relative shrink-0" : "relative"}>
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className={wide ? "h-20 w-20 lg:h-24 lg:w-24 rounded-xl object-cover" : "h-28 w-full object-cover"}
        />
        {onOffer && !wide && (
          <span className="absolute top-1.5 left-1.5 bg-orange-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
            OFFER
          </span>
        )}
      </div>
      <div className={wide ? "flex-1 min-w-0 py-1 pr-2" : "p-2.5"}>
        <p
          className={`font-semibold truncate ${
            wide ? "text-[15px]" : "text-sm"
          } ${dark ? "text-gray-100" : "text-gray-900"}`}
        >
          {dish.name}
        </p>
        {wide && (
          <p className={`text-xs truncate mt-0.5 ${dark ? "text-gray-500" : "text-gray-400"}`}>
            {dish.description}
          </p>
        )}
        <div className="flex items-center gap-2 mt-1">
          {onOffer && (
            <span className={`text-xs line-through ${dark ? "text-gray-600" : "text-gray-400"}`}>
              {naira(dish.price)}
            </span>
          )}
          <span className="text-orange-600 font-bold text-sm">
            {naira(dish.offerPrice || dish.price)}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
