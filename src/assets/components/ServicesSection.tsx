import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

// Local WebP images - ensure these exist in src/img/
import constructionImage from '../img/Jobsite.webp';
import civilEngineeringImage from '../img/Civil_Eng.webp';
import realEstateImage from '../img/Real_Estate.webp';
import commerceImage from '../img/ecommerce.jpg';
import backgroundImage from '../img/logo.jpeg'; // Single background image


interface Service {
  title: string;
  description: string;
  image: string;
  additionalInfo: string;
}

const services: Service[] = [
  {
    title: 'Construction',
    description: 'Building sustainable infrastructure with innovative designs, prioritizing quality and safety for industrial and public sector clients.',
    image: constructionImage,
    additionalInfo: 'Our construction services include full-scale building projects, from planning to execution, with a focus on eco-friendly materials and timely delivery.',
  },
  {
    title: 'Civil Engineering',
    description: 'Designing and maintaining critical infrastructure projects, leveraging expertise and partnerships for lasting impact.',
    image: civilEngineeringImage,
    additionalInfo: 'We specialize in bridges, roads, and water systems, ensuring compliance with the highest standards of engineering excellence.',
  },
  {
    title: 'Real Estate',
    description: 'Developing premium properties for modern living, tailored to individual clients seeking luxury and comfort.',
    image: realEstateImage,
    additionalInfo: 'From high-end apartments to commercial spaces, our developments emphasize innovative design and prime locations.',
  },
  {
    title: 'Commerce/Trading',
    description: 'Delivering high-quality goods and services through strategic trading networks, ensuring customer satisfaction.',
    image: commerceImage,
    additionalInfo: 'Our trading division handles distribution of construction materials and other goods, with a commitment to reliability and efficiency.',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-16 px-4 max-w-7xl mx-auto bg-gray-800">
      {/* Stats Subsection with Background Image */}
      <div
        className="relative mb-12 bg-cover bg-center rounded-lg p-8"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="relative z-10 bg-gray-900/70 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-center text-white mb-12">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-800 rounded-lg text-center">
              <h3 className="text-4xl font-bold text-blue-600">15+</h3>
              <p className="text-gray-300">Years of Experience</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-lg text-center">
              <h3 className="text-4xl font-bold text-blue-600">75+</h3>
              <p className="text-gray-300">Projects Completed</p>
            </div>
            <div className="p-6 bg-gray-800 rounded-lg text-center">
              <h3 className="text-4xl font-bold text-blue-600">50+</h3>
              <p className="text-gray-300">Partners & Clients</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Cards */}
      <h2 className="text-3xl font-bold text-center text-white mb-12">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 bg-gray-900 rounded-lg shadow-md"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-40 object-cover mb-4 rounded"
              loading="lazy"
            />
            <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
            <p className="text-gray-300 mb-4">{service.description}</p>
            <p className="text-gray-400 text-sm">{service.additionalInfo}</p>
            {service.title === 'Real Estate' && (
              <RouterLink
                to="/apartments"
                className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
              >
                Explore Properties
              </RouterLink>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;