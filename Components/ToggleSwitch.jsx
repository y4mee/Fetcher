import React from "react";
import { Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";

const ToggleSwitch = ({ isDark, toggleTheme }) => {
  return (
    <div
      onClick={toggleTheme}
      className="
        relative 
        w-full h-full                     /* fills parent div */
        rounded-[60px]                    /* pill shape */
        cursor-pointer 
        transition-all duration-300 ease-in-out 
        bg-white/70 border border-white 
        hover:scale-[1.02] active:scale-95 
        shadow-lg hover:shadow-xl
        overflow-hidden                    /* prevent inner element overflow */
      "
    >
      {/* Sliding Ball */}
      <motion.div
        animate={{ top: isDark ? "65%" : "5%" }}
        transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
        className="
          absolute 
          left-[12%]                        /* centers ball horizontally */
          w-[75%] h-[30%]                   /* scaled to fit parent */
          rounded-full 
          shadow-lg 
          flex items-center justify-center
        "
        style={{ backgroundColor: isDark ? "black" : "white" }}
      >
        {isDark ? (
          <Moon size={24} className="text-white fill-white" />
        ) : (
          <Sun size={24} className="text-black fill-black" />
        )}
      </motion.div>

      {/* Background Icons */}
      <div className="absolute inset-0 flex flex-col items-center justify-between py-5">
        <Sun
          size={20}
          className={`text-gray-400 transition-opacity duration-300 ${
            isDark ? "opacity-30" : "opacity-0"
          }`}
        />
        <Moon
          size={20}
          className={`text-gray-400 transition-opacity duration-300 ${
            !isDark ? "opacity-30" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
};

export default ToggleSwitch;
