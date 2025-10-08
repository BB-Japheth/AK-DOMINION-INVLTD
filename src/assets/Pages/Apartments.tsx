import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer"; // Assuming you have a Footer component
import apartment1 from "../img/AK_Kit.webp"; // Replace with your images
import apartment2 from "../img/AK_B.webp";
import apartment3 from "../img/AK_POOL.webp";

// Slideshow images
const slideshowImages = [apartment1, apartment2, apartment3];

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

const slideVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface Apartment {
  title: string;
  image: string;
  bedrooms: number;
  size: string;
  price: string;
  availability: string;
}

const apartments: Apartment[] = [
  {
    title: "Luxury Studio",
    image: apartment1,
    bedrooms: 1,
    size: "450 sq ft",
    price: "$1,200/month",
    availability: "Available",
  },
  {
    title: "Two-Bedroom Suite",
    image: apartment2,
    bedrooms: 2,
    size: "850 sq ft",
    price: "$2,500/month",
    availability: "Available",
  },
  {
    title: "Penthouse",
    image: apartment3,
    bedrooms: 3,
    size: "1,200 sq ft",
    price: "$4,000/month",
    availability: "Waitlist",
  },
];

const Apartments: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 5000); // 5-second interval
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="min-h-screen relative flex items-center justify-center bg-cover bg-center">
        <motion.div
          className="absolute inset-0"
          key={slideshowImages[currentSlide]}
          initial="enter"
          animate="center"
          exit="exit"
          variants={slideVariants}
          transition={{ duration: 1 }}
          style={{
            backgroundImage: `url(${slideshowImages[currentSlide]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 bg-gray-900/70 w-full min-h-screen flex items-center justify-center">
          <div className="text-center max-w-4xl mx-auto px-4">
            <motion.h1
              className="text-5xl md:text-6xl font-bold mb-6"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
            >
              Discover Your Luxury Apartment
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-gray-300 mb-8"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.2 }}
            >
              Experience modern living with premium amenities in the heart of
              Accra.
            </motion.p>
            <motion.a
              href="/#contact"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-lg inline-block"
              variants={heroVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Book Now
            </motion.a>
          </div>
        </div>
      </section>

      {/* Apartment Listings */}
      <section className="py-16 px-4 max-w-7xl mx-auto bg-gray-800">
        <motion.h2
          className="text-3xl font-bold text-center text-white mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Our Apartments
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {apartments.map((apartment, index) => (
            <motion.div
              key={index}
              className="p-6 bg-gray-900 rounded-lg shadow-custom"
              initial="hidden"
              whileInView="visible"
              variants={cardVariants}
              viewport={{ once: true }}
            >
              <img
                src={apartment.image}
                alt={apartment.title}
                className="w-full h-48 object-cover mb-4 rounded"
              />
              <h3 className="text-xl font-semibold text-white mb-2">
                {apartment.title}
              </h3>
              <p className="text-gray-300">Bedrooms: {apartment.bedrooms}</p>
              <p className="text-gray-300">Size: {apartment.size}</p>
              <p className="text-gray-300">Price: {apartment.price}</p>
              <p className="text-gray-300 mb-4">
                Status: {apartment.availability}
              </p>
              <a
                href="/#contact"
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg font-medium transition-transform duration-300 hover:scale-105 hover:bg-blue-700"
              >
                Inquire Now
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
};

export default Apartments;
