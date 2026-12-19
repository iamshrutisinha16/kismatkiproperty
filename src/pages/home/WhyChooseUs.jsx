import React from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaHandshake,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./WhyChooseUs.css";

const features = [
  {
    title: "One clear starting point",
    description: "Share your property details, target value and preferred destination.",
    number: "01",
  },
  {
    title: "Options across India",
    description: "Explore listed properties in the cities that matter to you.",
    number: "02",
  },
  {
    title: "Sale or exchange",
    description: "Consider the route that best fits your property and plans.",
    number: "03",
  },
  {
    title: "Make an informed decision",
    description: "Review property details, valuation and terms before agreeing to a deal.",
    number: "04",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(to right, #fefefe, #eef3f8)",
      }}
    >
      <div className="container">
        {/* Center Heading */}
        <motion.div
          className="text-center mb-5"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-muted mb-2">A smarter way to explore your options</p>
          <h2 className="fw-bold">
            Why Choose <span className="text-primary">Kismat Ki Property?</span>
          </h2>
        </motion.div>

        <div className="row align-items-center">
          {/* Left Side: Features */}
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="row">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="col-sm-6 mb-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                >
                  <div
                    className="p-4 rounded bg-white shadow-sm h-100"
                    style={{
                      transition: "transform 0.3s",
                      borderLeft: "4px solid #007bff",
                    }}
                  >
                    <div className="d-flex align-items-center mb-2">
                      <div
                        className="me-3 rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                        style={{
                          width: "40px",
                          height: "40px",
                          fontWeight: "600",
                          fontSize: "16px",
                        }}
                      >
                        {feature.number}
                      </div>
                      <h6 className="fw-bold mb-0">{feature.title}</h6>
                    </div>
                    <p className="text-muted small mb-0">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Animated property exchange journey */}
          <motion.div
            className="col-lg-6 text-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="exchange-animation-panel">
              <div className="exchange-animation-heading">
                <span>PROPERTY EXCHANGE</span>
                <h3>One city to another</h3>
              </div>

              <div className="exchange-animation-route">
                <motion.div
                  className="exchange-route-card"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55 }}
                  viewport={{ once: true }}
                >
                  <img
                    src="/assets/featureproperty.jpeg"
                    alt="Example property in Jaipur"
                    loading="lazy"
                  />
                  <div className="exchange-route-label">
                    <span>YOUR PROPERTY</span>
                    <strong><FaMapMarkerAlt /> Jaipur</strong>
                  </div>
                </motion.div>

                <motion.div
                  className="exchange-route-arrow"
                  animate={{ scale: [1, 1.12, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  aria-hidden="true"
                >
                  <FaArrowRight />
                </motion.div>

                <motion.div
                  className="exchange-route-card"
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.12 }}
                  viewport={{ once: true }}
                >
                  <img
                    src="/assets/Noida1.webp"
                    alt="Example property in a preferred city"
                    loading="lazy"
                  />
                  <div className="exchange-route-label">
                    <span>YOUR NEXT CITY</span>
                    <strong><FaMapMarkerAlt /> Your choice</strong>
                  </div>
                </motion.div>
              </div>

              <motion.div
                className="exchange-agreement-step"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <span className="exchange-agreement-icon"><FaHandshake /></span>
                <span className="exchange-agreement-copy">
                  <strong>Review the match</strong>
                  <small>Compare values · Agree on terms</small>
                </span>
                <FaCheck className="exchange-agreement-check" aria-hidden="true" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

