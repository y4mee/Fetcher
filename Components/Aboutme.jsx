"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { MdDateRange } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";

const Aboutme = ({ isDark = false }) => {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="h-screen overflow-hidden relative p-8">
      {/* ------- Upper section (fades out) ------- */}
      <motion.div
        animate={{ opacity: clicked ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10"
        style={{ pointerEvents: clicked ? "none" : "auto" }}
      >
        <div className="flex gap-10 mb-8">
          <div
            className={`flex items-center justify-start px-5 gap-6 w-[270px] h-[80px] bg-white/40 outline-1 outline-white border-1 border-white rounded-[80px] ${
              isDark ? "bg-white/80" : ""
            }`}
          >
            <span className="text-black text-[45px]">
              <FaRegClock />
            </span>
            <div className="text-black font-medium">12:00 PM</div>
          </div>
          <div
            className={`flex items-center justify-start px-5 gap-6 w-[270px] h-[80px] bg-white/40 outline-1 outline-white border-1 border-white rounded-[80px] ${
              isDark ? "bg-white/80" : ""
            }`}
          >
            <span className="text-black text-[45px]">
              <MdDateRange />
            </span>
            <div className="text-black font-medium">Nov 22, 2025</div>
          </div>
        </div>

        <div
          className={`flex flex-col items-center gap-8 w-[600px] h-[380px] bg-white/40 outline-1 outline-white border-1 border-white rounded-[80px] ${
            isDark ? "bg-white/80" : ""
          }`}
        >
          <div className="flex items-center justify-start px-8 mt-10 w-[470px] h-[80px] bg-white/50 outline-1 outline-white border-1 border-white rounded-[80px]">
            <h2 className="text-black font-semibold text-3xl">About me</h2>
          </div>
          <p className="px-10 text-black">
            I'm a 21-year-old junior full-stack developer and CS student.
            Starting as a self-taught developer and have been coding since 2021,
            my expertise focuses mainly on web & app development. <br />
            I love roguelike games and music like Cubibibibismand enjoy playing
            rougelite and hack-n-slash games and listening to whatever doesn't
            make my ears bleed. You can see the songs I'm listening to or the
            games I'm playing on the top of the page.
          </p>
        </div>
      </motion.div>

      {/* -------- Expandable div (expands from top) -------- */}
      <motion.div
        onClick={() => setClicked(!clicked)}
        initial={{ height: 490 }}
        animate={{ height: clicked ? 981 : 420 }}
        transition={{ duration: 0.5 }}
        className={`absolute left-8  items-center justify-start w-[600px] bg-white/40 outline-1 outline-white border-1 border-white rounded-[80px] ${
          isDark ? "bg-white/80" : ""
        }`}
        style={{
          cursor: "pointer",
          bottom: "-0.6rem",
        }}
      >
        <div className="px-8 text-black">
         
          
        </div>
      </motion.div>
    </div>
  );
};

export default Aboutme;