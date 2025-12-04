import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

import bgImg from "../assets/landing_bg1.jpg";
import webLogo from "../assets/web_logo2.png";
import chatbotLogo from "../assets/chatbot_logo2.jpg";
import googleIcon from "../assets/google_icon.png";

const LandingPage = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  // Helper: determine mobile or desktop for logo slide distance
  const logoSlideX = window.innerWidth < 640 ? 0 : -10; // unchanged

  const handleGoogleLogin = () => {
    navigate("/chat");
  };

  return (
    <div
      className="relative min-h-screen flex flex-col bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-black bg-opacity-30" />

      {/* Navbar */}
      <nav className="relative z-10 w-full h-24 sm:h-28 flex flex-row items-center justify-between px-4 sm:px-8 py-4">
        <div className="sm:space-x-10 items-center">
          <img
            src={webLogo}
            alt="Main Logo"
            className="w-32 h-16 sm:mt-6 sm:w-28 sm:h-28 object-contain"
          />
        </div>
        {/* Desktop nav buttons */}
        <div className="hidden md:flex items-center mr-2 sm:mr-8 space-x-6 sm:space-x-14">
          <button
            className="text-white uppercase text-sm sm:text-base font-bold hover:text-gray-300 hover:scale-105 transition"
            onClick={() => setAboutOpen(true)}
          >
            About
          </button>
          <button className="text-white uppercase text-sm sm:text-base font-bold hover:text-gray-300 hover:scale-105 transition">
            Contact Us
          </button>
        </div>
        {/* Hamburger for mobile */}
        <div className="md:hidden relative">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none text-white text-3xl"
            aria-label="Open menu"
          >
            <FiMenu />
          </button>
        </div>
      </nav>

      {/* Full-screen mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-85 z-50 flex flex-col items-center justify-center md:hidden">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-5 right-5 text-white text-4xl"
            aria-label="Close menu"
          >
            &times;
          </button>
          <button
            className="text-white uppercase text-2xl font-bold mb-5 hover:text-gray-300 transition"
            onClick={() => {
              setAboutOpen(true);
              setMenuOpen(false);
            }}
          >
            About
          </button>
          <button className="text-white uppercase text-2xl font-bold hover:text-gray-300 transition">
            Contact Us
          </button>
        </div>
      )}

      {/* Main Content section */}
      <div className="flex flex-col items-center justify-center relative z-10 space-y-10 flex-1">
        <img
          src={chatbotLogo}
          alt="Chatbot Logo"
          className="w-36 h-36 sm:w-44 sm:h-44 mb-2 rounded-full"
        />
        {/* Tagline below chatbot logo */}
        <div className="flex flex-col items-center">
          <span className="text-white text-3xl uppercase sm:text-4xl font-extrabold mb-0 leading-tight">
            CHATBOT
          </span>
          <span className="text-white text-xl sm:text-2xl font-bold mt-2 text-center">
            Your shortcut to smarter support.
          </span>
        </div>
        <button
          onClick={handleGoogleLogin}
          className="flex items-center gap-2 sm:gap-3 px-6 py-2 sm:px-8 sm:py-2 rounded-lg bg-white bg-opacity-10 text-white hover:text-black font-bold text-base sm:text-lg shadow-lg mt-8 hover:bg-white transition"
        >
          <img src={googleIcon} alt="Google" className="w-5 h-5 sm:w-6 sm:h-6" />
          Continue with Google
        </button>
      </div>

      {/* About Modal Section */}
      <AnimatePresence>
        {aboutOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              background: "rgba(20,22,26,0.85)",
              backdropFilter: "blur(2px)"
            }}
          >
             {/* Close Icon */}
              <button
                className="fixed top-4 right-5 text-white text-3xl hover:text-gray-300 z-20"
                onClick={() => setAboutOpen(false)}
                aria-label="Close About"
              >
                <FiX />
              </button>
            <motion.div
              className="
                relative w-full max-w-2xl mx-3
                flex flex-col sm:flex-row sm:items-center bg-gray-200 bg-opacity-90 rounded-xl shadow-xl p-6 sm:p-10
                sm:max-h-none
                max-h-[80vh] overflow-y-auto
              "
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.33, ease: [0.17, 0.67, 0.62, 0.97] }}
            >
              <div className="flex flex-col items-center w-full sm:w-auto sm:items-start">
                <motion.img
                  src={chatbotLogo}
                  alt="Chatbot Logo"
                  className="w-28 h-28 sm:w-32 sm:h-32 rounded-full mb-3 sm:mb-0"
                  initial={{ x: -100, opacity: 0 }}
                  animate={{
                    x: logoSlideX,
                    opacity: 1,
                    transition: { type: "spring", stiffness: 50, damping: 18 }
                  }}
                  exit={{ x: 0, opacity: 0, transition: { duration: 0.2 } }}
                />
                {/* Heading below logo on small screens */}
                <div className="sm:hidden flex flex-col items-center mt-2 w-full">
                  <h2 className="text-2xl font-extrabold text-gray-900 text-center">
                    About CHATBOT
                  </h2>
                </div>
              </div>
              <div className="flex flex-col justify-center flex-1 mt-10 sm:mt-0 sm:ml-5">
                <div className="hidden sm:block mb-1">
                  <h2 className="text-2xl font-extrabold text-gray-900 text-left">
                    About CHATBOT
                  </h2>
                </div>
                <div className="text-gray-700 text-lg font-medium text-center sm:text-left space-y-3">
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem totam harum exercitationem dolores, cum ex illo facere minus fugit sapiente animi rerum debitis aut quia officiis. Quidem deleniti at dignissimos inventore nisi pariatur libero beatae nobis nulla, placeat, sint quibusdam.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, ratione natus? Reiciendis quidem, ipsum veritatis perspiciatis iure quam odit unde ut dignissimos tempore culpa nesciunt itaque. Dignissimos rerum eos cumque corporis. Commodi adipisci nemo quaerat!
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, vero dolorem id tempora alias soluta et rem, nesciunt placeat saepe aut nihil sed voluptatem aspernatur a repellat adipisci praesentium perferendis minus laudantium veniam voluptatibus quos.
                  </p>
                </div>
              </div>
             
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LandingPage;
