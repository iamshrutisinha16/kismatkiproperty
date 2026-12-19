import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaClipboardList, FaHandshake, FaMapMarkerAlt } from "react-icons/fa";
import "./SellProperty.css";

const steps = [
  {
    icon: FaClipboardList,
    title: "Share your property",
    description: "Tell us its city, type, expected value and key details.",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Choose your destination",
    description:
      "Share where you want to move. We help you explore relevant listings and possible exchange options.",
  },
  {
    icon: FaHandshake,
    title: "Compare and agree",
    description:
      "Discuss any value difference, review the details and proceed only when both sides agree.",
  },
];

const SellProperty = () => (
  <section className="exchange-process-section" id="property-exchange">
    <div className="container">
      <div className="exchange-process-heading">
        <span>HOW IT WORKS</span>
        <h2>From the property you own to the city you choose</h2>
        <p>
          Share your requirements, explore possible matches and discuss the terms
          with clarity. Every exchange depends on availability and mutual agreement.
        </p>
      </div>

      <div className="exchange-process-grid">
        {steps.map((step, index) => {
          const StepIcon = step.icon;

          return (
            <motion.article
              className="exchange-process-card"
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <div className="exchange-process-card-top">
                <motion.span
                  className="exchange-process-icon"
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 2.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.25,
                  }}
                  aria-hidden="true"
                >
                  <StepIcon />
                </motion.span>
                <span className="exchange-process-number">0{index + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < steps.length - 1 && (
                <FaArrowRight className="exchange-process-next" aria-hidden="true" />
              )}
            </motion.article>
          );
        })}
      </div>

      <div className="exchange-process-action">
        <a href="#property-inquiry" className="exchange-process-cta">
          Tell us what you're looking for <FaArrowRight aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default SellProperty;
