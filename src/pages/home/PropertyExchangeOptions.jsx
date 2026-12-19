import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaBuilding, FaHome, FaMapMarkedAlt } from "react-icons/fa";
import "./PropertyExchangeOptions.css";

const propertyTypes = [
  {
    icon: FaHome,
    title: "Homes & apartments",
    description:
      "Explore options for a flat, house or villa in the city you want to call home.",
  },
  {
    icon: FaBuilding,
    title: "Commercial spaces",
    description:
      "Share details about an office, shop or other commercial property you own.",
  },
  {
    icon: FaMapMarkedAlt,
    title: "Land & plots",
    description:
      "Tell us the location, size and expected value of your land or plot.",
  },
];

function PropertyExchangeOptions() {
  return (
    <section className="property-types-section" aria-labelledby="property-types-title">
      <div className="container">
        <div className="property-types-heading">
          <span>PROPERTY EXCHANGE OPTIONS</span>
          <h2 id="property-types-title">What kind of property do you own?</h2>
          <p>
            Every move is different. Start with the property you have, then tell
            us where you would like your next opportunity to be.
          </p>
        </div>

        <div className="property-types-grid">
          {propertyTypes.map((property, index) => {
            const PropertyIcon = property.icon;

            return (
              <motion.article
                className="property-types-card"
                key={property.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <span className="property-types-icon" aria-hidden="true">
                  <PropertyIcon />
                </span>
                <h3>{property.title}</h3>
                <p>{property.description}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="property-types-note">
          <p>
            Share your property details and preferred destination to explore a
            suitable next step. Any exchange depends on availability, due
            diligence and mutual agreement.
          </p>
          <a href="#property-inquiry">
            Discuss your property <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default PropertyExchangeOptions;
