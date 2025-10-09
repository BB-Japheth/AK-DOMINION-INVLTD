import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion } from "framer-motion";
import ServicesSection from "../components/ServicesSection";
import ContactSection from "../components/ContactSection";
import heroImage from "../img/background.webp"; // Your splash image
import {easeOut } from "framer-motion";


const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
};

const buttonVariants = {
  hover: { scale: 1.05, transition: { duration: 0.3 } },
  tap: { scale: 0.95 },
};

const Home: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="bg-gray-900/70 w-full min-h-screen flex items-center justify-center">
          <div className="text-center max-w-4xl mx-auto px-4">
            <motion.h1
              className="text-5xl md:text-6xl font-bold mb-6"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
            >
              Welcome to AK Dominion Investment Limited
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-8"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
            >
              Delivering exceptional value through construction, civil
              engineering, real estate, and commerce.
            </motion.p>
            <motion.div
              className="flex justify-center gap-4"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
            >
              <RouterLink
                to="/apartments"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-lg"
              >
                <motion.span
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  Discover Our Apartments
                </motion.span>
              </RouterLink>
              <RouterLink
                to="/#services"
                className="px-6 py-3 bg-gray-700 text-white rounded-lg font-medium shadow-lg"
              >
                <motion.span
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  Explore Our Services
                </motion.span>
              </RouterLink>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Placeholder for About section */}
    </div>
  );
};

export default Home;
