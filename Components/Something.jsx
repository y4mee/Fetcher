"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Something() {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="bg-black/70 h-screen w-full flex flex-col items-center justify-center gap-5">
      
      {/* Red div: static for now, can add click later */}
      <motion.div
                style={{
          height: 100,
          width: 200,
          backgroundColor: "red",
        }}
        animate={{ opacity: clicked ? 0 : 0.8 }}
        
        className="p-10 absolute top-50"
      />

      {/* Green div: click to toggle height */}
      <motion.div
  onClick={() => setClicked(!clicked)}
  initial={{ scaleY: 1 }}
  animate={{ scaleY: clicked ? 3 : 1 }} // 3× original height
  transition={{ duration: 0.5 }}
  style={{
    backgroundColor: "green",
    width: 200,
    height: 65,       // base height
    transformOrigin: "bottom", // now it actually grows from top
    cursor: "pointer",
    position: "absolute",   // if you want to overlap red
    
  }}
/>
      
    </div>
  );
}
