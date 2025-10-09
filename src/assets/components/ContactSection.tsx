import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";
import emailjs from "@emailjs/browser";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import {easeOut} from "framer-motion";


const formVariants= {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

const inputVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.5 },
  }),
};

const buttonVariants = {
  hover: { scale: 1.05, transition: { duration: 0.3 } },
  tap: { scale: 0.95 },
  pulse: {
    scale: [1, 1.02, 1],
    transition: { duration: 1.5, repeat: Infinity, ease: easeOut },
  },
};

const ContactSection: React.FC = () => {
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    try {
      await emailjs.sendForm(
        "service_hpag5ml",
        "template_t9fa49j",
        form.current,
        "hlYGRqaEyZsM6DGh7"
      );

      toast.success("Message sent successfully!", {
        style: {
          background: "#1f2937",
          color: "#fff",
          border: "1px solid #3b82f6",
        },
      });
      form.current.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);
      toast.error("Something went wrong. Try again.", {
        style: {
          background: "#1f2937",
          color: "#fff",
          border: "1px solid #ef4444",
        },
      });
    }
  };

  return (
    <section
      id="contact"
      className="py-16 px-4 max-w-7xl mx-auto bg-gray-800 relative"
    >
      <Toaster position="top-right" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-white">Partner with Us</h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            From groundbreaking construction projects to luxurious real estate
            and strategic commerce partnerships, AK Dominion is here to deliver
            excellence. Reach out to start the conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            className="space-y-4"
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3
              className="text-xl font-semibold text-white mb-4"
              variants={inputVariants}
              custom={0}
            >
              Send Us a Message
            </motion.h3>
            <motion.input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white"
              variants={inputVariants}
              custom={1}
            />
            <motion.input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white"
              variants={inputVariants}
              custom={2}
            />
            <motion.select
              name="subject"
              required
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white"
              variants={inputVariants}
              custom={3}
            >
              <option value="">Select Service</option>
              <option value="Construction">Construction</option>
              <option value="Civil Engineering">Civil Engineering</option>
              <option value="Real Estate">Real Estate</option>
              <option value="Commerce/Trading">Commerce/Trading</option>
              <option value="Other">Other (Specify in message)</option>
            </motion.select>
            <motion.textarea
              name="message"
              rows={5}
              placeholder="Describe your request..."
              required
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white"
              variants={inputVariants}
              custom={4}
            />
            <motion.input
              type="text"
              name="location"
              placeholder="Location (optional)"
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded text-white"
              variants={inputVariants}
              custom={5}
            />
            <motion.div
              className="flex justify-center gap-4"
              variants={inputVariants}
              custom={6}
            >
              <motion.button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium shadow-lg"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                animate="pulse"
              >
                Send Message
              </motion.button>
              <motion.button
                type="reset"
                className="px-6 py-3 bg-gray-700 text-white rounded-lg font-medium"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                Clear
              </motion.button>
            </motion.div>
          </motion.form>

          {/* Contact Details & Map */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-gray-300 space-y-4">
              <h3 className="text-xl font-semibold text-white">Get in Touch</h3>
              <div className="flex items-center gap-3">
                <a
                  href="mailto:dominionluxuryapartment@gmail.com"
                  className="text-blue-400 hover:text-blue-300"
                >
                  <FaEnvelope className="text-2xl" />
                </a>
                <a
                  href="https://wa.me/233599463533?text=Hello%20AK%20Dominion%2C%20I'm%20interested%20in%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300"
                >
                  <FaWhatsapp className="text-2xl" />
                </a>
         
              </div>
              <p>Address: 123 Dominion Plaza, Accra, Ghana</p>
            </div>

            {/* Map */}
            <div className="mt-6 overflow-hidden rounded-2xl shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3970.473537594929!2d-0.046858925014185045!3d5.644410994336843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNcKwMzgnMzkuOSJOIDDCsDAyJzM5LjQiVw!5e0!3m2!1sen!2sgh!4v1759807640173!5m2!1sen!2sgh"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AK Dominion Location"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
