import React, { useRef } from "react";
import { Link as RouterLink } from "react-router-dom";
import { motion, useMotionValue, useInView, useAnimation } from "framer-motion";
import { useEffect } from "react";

// Local WebP images - replace with your converted files in src/img/
import constructionImage from "../img/Jobsite.webp";
import civilEngineeringImage from "../img/Civil_Eng.webp";
import realEstateImage from "../img/Real_Estate.webp";
import commerceImage from "../img/ecommerce.jpg";
import backgroundImage from "../img/logo.jpeg"; // Single background image

interface Service {
  title: string;
  description: string;
  image: string;
  additionalInfo: string;
}

const services: Service[] = [
  {
    title: "Construction",
    description:
      "Building sustainable infrastructure with innovative designs, prioritizing quality and safety.",
    image: constructionImage,
    additionalInfo:
      "Full-scale projects with eco-friendly materials and timely delivery.",
  },
  {
    title: "Civil Engineering",
    description:
      "Designing and maintaining critical infrastructure with expertise and partnerships.",
    image: civilEngineeringImage,
    additionalInfo:
      "Specializing in bridges, roads, and water systems with high standards.",
  },
  {
    title: "Real Estate",
    description:
      "Developing premium properties for modern living, tailored to individual clients.",
    image: realEstateImage,
    additionalInfo:
      "High-end apartments and commercial spaces in prime locations.",
  },
  {
    title: "Commerce/Trading",
    description:
      "Delivering high-quality goods through strategic trading networks.",
    image: commerceImage,
    additionalInfo:
      "Reliable distribution of construction materials and other goods.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const statVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 px-4 max-w-7xl mx-auto bg-gray-800">
      {/* Stats Subsection with Background Image */}
      <div
        className="relative mb-12 bg-cover bg-center rounded-lg p-8"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="relative z-10 bg-gray-900/70 p-8 rounded-lg">
          <motion.h2
            className="text-3xl font-bold text-center text-white mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Achievements
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard label="Years of Experience" target={15} />
            <StatCard label="Projects Completed" target={75} />
            <StatCard label="Partners & Clients" target={50} />
          </div>
        </div>
      </div>

      {/* Services Cards */}
      <motion.h2
        className="text-3xl font-bold text-center text-white mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our Services
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="p-6 bg-gray-900 rounded-lg shadow-custom"
            initial="hidden"
            whileInView="visible"
            variants={cardVariants}
            viewport={{ once: true }}
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-40 object-cover mb-4 rounded"
            />
            <h3 className="text-xl font-semibold text-white mb-2">
              {service.title}
            </h3>
            <p className="text-gray-300 mb-4">{service.description}</p>
            <p className="text-gray-400 text-sm">{service.additionalInfo}</p>
            {service.title === "Real Estate" && (
              <RouterLink
                to="/apartments"
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium transition-transform duration-300 hover:scale-105 hover:bg-blue-700"
              >
                Explore Properties
              </RouterLink>
            )}
          </motion.div>
        ))}
      </div>

      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${statsBg})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20" />

        <div className="container relative z-10 mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-primary mb-2 animate-count-up">
                {counters.years}+
              </div>
              <div className="text-xl text-muted-foreground">
                Years of Excellence
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-primary mb-2 animate-count-up">
                {counters.projects}+
              </div>
              <div className="text-xl text-muted-foreground">
                Completed Projects
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-primary mb-2 animate-count-up">
                {counters.partners}+
              </div>
              <div className="text-xl text-muted-foreground">
                Trusted Partners
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </section>
  );
};

interface StatCardProps {
  label: string;
  target: number;
}

const StatCard: React.FC<StatCardProps> = ({ label, target }) => {
  const count = useMotionValue(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      console.log(`StatCard ${label} is in view`); // Debug log
      controls.start({ opacity: 1, y: 0 });
      count.set(0); // Reset to 0
      controls.start({
        value: target,
        transition: { duration: 2, ease: "easeOut" },
      });
    }
  }, [isInView, controls, count, target]);

  return (
    <motion.div
      ref={ref}
      className="p-6 bg-gray-800 rounded-lg text-center"
      initial="hidden"
      animate={controls}
      variants={statVariants}
    >
      <motion.h3
        className="text-4xl font-bold text-blue-600"
        animate={{ value: count }}
        custom={count}
        variants={{
          hidden: { value: 0 },
          visible: {
            value: target,
            transition: { duration: 2, ease: "easeOut" },
          },
        }}
      >
        {Math.round(count.get())}+
      </motion.h3>
      <p className="text-gray-300">{label}</p>
    </motion.div>
  );
};

export default ServicesSection;
