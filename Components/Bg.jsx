"use client";

import React, { useState, useEffect } from "react";
import MainFrame from "./MainFrame";
import { motion, AnimatePresence } from "framer-motion";

const Bg = () => {
  const [isDark, setIsDark] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = React.useRef(null);
  const darkVideoRef = React.useRef(null);
  const audioRef = React.useRef(null);

  useEffect(() => setIsLoaded(true), []);

  useEffect(() => {
    // Set video start time to 3 seconds for light mode
    if (videoRef.current && !isDark) {
      videoRef.current.currentTime = 3;
    }
    // Set video start time for dark mode if needed
    if (darkVideoRef.current && isDark) {
      darkVideoRef.current.currentTime = 0;
    }
  }, [isDark]);

  // Handle light mode video to loop before last 3 seconds
  useEffect(() => {
    const handleTimeUpdate = () => {
      if (videoRef.current && !isDark) {
        const duration = videoRef.current.duration;
        const currentTime = videoRef.current.currentTime;
        // Restart video 3 seconds before the end
        if (duration - currentTime <= 3) {
          videoRef.current.currentTime = 3;
        }
      }
    };

    const video = videoRef.current;
    if (video) {
      video.addEventListener('timeupdate', handleTimeUpdate);
      return () => video.removeEventListener('timeupdate', handleTimeUpdate);
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const toggleMute = async () => {
    if (audioRef.current) {
      try {
        if (isMuted) {
          // Set start time (change this number to your desired start time in seconds)
          audioRef.current.currentTime = 10; // Starts at 10 seconds
          audioRef.current.volume = 0.7; // Set volume to 70%
          await audioRef.current.play();
        } else {
          // Pause audio
          audioRef.current.pause();
        }
        setIsMuted(!isMuted);
      } catch (error) {
        console.error("Error toggling audio:", error);
      }
    }
  };

  const handleAudioLoad = () => {
    // Set default start time when audio loads
    if (audioRef.current) {
      audioRef.current.currentTime = 35; // Change this to your desired start time
      audioRef.current.volume = 0.7;
    }
  };

  const handleVideoLoad = () => {
    // Set start time when light video is loaded
    if (videoRef.current) {
      videoRef.current.currentTime = 3;
    }
  };

  return (
    <>
      {/* Background Music - Hidden Audio Element */}
      <audio ref={audioRef} loop onLoadedMetadata={handleAudioLoad}>
        <source src="https://woeuxcafijmltululvuh.supabase.co/storage/v1/object/public/Videos/BGM.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      {/* Music Toggle Button - Top Right */}
      <button
        onClick={toggleMute}
        className="fixed top-8 right-8 z-50 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full p-4 transition-all duration-300 border border-white/30 shadow-lg"
        aria-label={isMuted ? "Play Music" : "Pause Music"}
      >
        {isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        )}
      </button>

      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.div
            key="dark"
            className="fixed inset-0 z-0 w-full h-full bg-black overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <video
              ref={darkVideoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover absolute"
            >
              <source src="https://woeuxcafijmltululvuh.supabase.co/storage/v1/object/public/Videos/DarkMode.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        ) : (
          <motion.div
            key="light"
            className="fixed inset-0 z-0 w-full h-full overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              onLoadedMetadata={handleVideoLoad}
              className="w-full h-full object-cover absolute"
            >
              <source
               src="https://woeuxcafijmltululvuh.supabase.co/storage/v1/object/public/Videos/LightMode.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4 md:p-0">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
          className="w-full max-w-[1500px] mx-auto"
        >
          <MainFrame isDark={isDark} toggleTheme={toggleTheme} />
        </motion.div>
      </div>
    </>
  );
};

export default Bg;