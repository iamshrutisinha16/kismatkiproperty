import React, { useEffect, useState } from "react";
import "./PropertyDetails.css";
import { useParams } from "react-router-dom";
import axios from "axios";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaBed,
  FaRulerCombined,
  FaWhatsapp,
  FaPhoneAlt,
  FaBuilding,
  FaHome,
  FaCheckCircle,
} from "react-icons/fa";

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const res = await axios.get(
          "https://kismatkiproperty-backend.onrender.com/api/properties"
        );
        setProperty(res.data.find((item) => item._id === id) || null);
      } catch (error) {
        console.error("Property details error:", error);
        setProperty(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [id]);

  if (loading) {
    return (
      <div className="pd-loading-wrap" role="status" aria-label="Loading property">
        <div className="pd-loading-skeleton pd-loading-image" />
        <div className="pd-loading-skeleton pd-loading-card" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="pd-not-found-wrap">
        <FaBuilding />
        <h1>Property not found</h1>
        <p>This listing may have been removed or is temporarily unavailable.</p>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/918595076589?text=${encodeURIComponent(
    `Hi, I'm interested in ${property.title} at ${property.location}`
  )}`;

  return (
    <div className="pd-main-wrapper">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="pd-top-image-wrap"
      >
        <img
          src={property.image}
          alt={property.title}
          className="pd-top-image"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/assets/propertyimage.jpeg";
          }}
        />
        <div className="pd-dark-layer" />
        <div className="pd-image-content">
          <div className="pd-breadcrumb">
            <FaHome /> Properties <span>/</span> {property.location || "India"}
          </div>
          <span className="pd-tag">{property.tag || property.type || "Featured"}</span>
          <h1>{property.title}</h1>
          <p>
            <FaMapMarkerAlt />
            {property.location || "Location available on request"}
          </p>
        </div>
      </motion.section>

      <div className="pd-content-area">
        <div className="pd-grid-layout">
          <motion.main
            className="pd-main-column"
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <section className="pd-price-card">
              <div>
                <span className="pd-price-title">
                  {property.type ? `${property.type} property` : "Property price"}
                </span>
                <h2>{property.price ? `₹ ${property.price}` : "Price on request"}</h2>
              </div>
              <span className="pd-premium-badge">
                <FaCheckCircle /> Verified Listing
              </span>
            </section>

            <section className="pd-feature-grid" aria-label="Property features">
              <div className="pd-feature-box">
                <div className="pd-feature-icon"><FaBed /></div>
                <div><span>Bedrooms</span><h4>{property.bedrooms || "N/A"}</h4></div>
              </div>
              <div className="pd-feature-box">
                <div className="pd-feature-icon"><FaRulerCombined /></div>
                <div><span>Area</span><h4>{property.area || "On Request"}</h4></div>
              </div>
              <div className="pd-feature-box">
                <div className="pd-feature-icon"><FaBuilding /></div>
                <div><span>Property Type</span><h4>{property.type || "Residential"}</h4></div>
              </div>
            </section>

            <section className="pd-description-box">
              <span className="pd-section-kicker">PROPERTY OVERVIEW</span>
              <h3>About This Property</h3>
              <p>
                Discover this premium property in {property.location || "a prime location"}.
                It offers a well-planned layout, quality construction and excellent
                convenience for families and investors seeking a comfortable modern lifestyle.
              </p>
              <div className="pd-highlights">
                <span><FaCheckCircle /> Prime Location</span>
                <span><FaCheckCircle /> Modern Living</span>
                <span><FaCheckCircle /> Investment Potential</span>
                <span><FaCheckCircle /> Expert Assistance</span>
              </div>
            </section>
          </motion.main>

          <motion.aside
            className="pd-side-column"
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <div className="pd-contact-card">
              <div className="pd-contact-heading">
                <span className="pd-agent-avatar"><FaBuilding /></span>
                <div>
                  <small>PROPERTY CONSULTANT</small>
                  <h3>Interested in this property?</h3>
                </div>
              </div>
              <p>Speak with our team for pricing, availability and a site visit.</p>
              <a href="tel:+918595076589" className="pd-call-btn">
                <FaPhoneAlt /> Call Now
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="pd-whatsapp-btn">
                <FaWhatsapp /> WhatsApp
              </a>
              <div className="pd-response-note"><span /> Usually responds quickly</div>
            </div>
          </motion.aside>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
