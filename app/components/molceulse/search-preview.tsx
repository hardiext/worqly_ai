"use client";

import { Search, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function JobSearchDark() {
  return (
    <div className="w-full flex items-center justify-center mt-10">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="
          bg-neutral-900/60 
          border border-neutral-800 
          backdrop-blur-md 
          rounded-full 
          px-4 py-3
          flex items-center gap-4
          max-w-xl w-full
          shadow-[0_0_12px_rgba(255,255,255,0.06)]
        "
      >
        {/* Search Input */}
        <div className="flex items-center gap-2 flex-1">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Find job here"
            className="
              bg-transparent 
              outline-none 
              w-full 
              text-gray-200 
              placeholder:text-gray-500
            "
          />
        </div>

        {/* Divider */}
        <div className="w-px h-6 bg-neutral-700"></div>

        {/* Location Input */}
        <div className="flex items-center gap-2 flex-1">
          <MapPin className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            defaultValue="Liverpool, UK"
            className="
              bg-transparent 
              outline-none 
              w-full 
              text-gray-200 
              placeholder:text-gray-500
            "
          />
        </div>

        {/* Button */}
        <button
          className="
            bg-blue-600 
            hover:bg-blue-500 
            text-white 
            font-medium 
            px-6 py-2 
            rounded-full
            transition
          "
        >
          Search
        </button>
      </motion.div>
    </div>
  );
}
