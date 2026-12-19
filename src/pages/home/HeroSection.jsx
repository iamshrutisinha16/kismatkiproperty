import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import "./HeroSection.css";

import {
  FaSearch,
  FaMicrophone,
  FaHome,
  FaBuilding,
  FaBriefcase,
  FaProjectDiagram,
  FaArrowRight,
  FaPhoneAlt,
  FaHandshake,
  FaMapMarkerAlt,
  FaTruck,
} from "react-icons/fa";

const cityJourneys = [
  {
    id: "goa-delhi",
    origin: "Goa",
    destination: "Delhi",
    originImage: "/assets/hero-property-background.jpg",
    destinationImage: "/assets/hero-delhi-home.jpg",
    description:
      "Own in Goa and looking toward Delhi? Explore property exchange possibilities across India.",
  },
  {
    id: "jaipur-bengaluru",
    origin: "Jaipur",
    destination: "Bengaluru",
    originImage: "/assets/featureproperty.jpeg",
    destinationImage: "/assets/herobanner.png",
    description:
      "Have a home in Jaipur and planning a move to Bengaluru? Explore possible matches for your next chapter.",
  },
  {
    id: "mumbai-hyderabad",
    origin: "Mumbai",
    destination: "Hyderabad",
    originImage: "/assets/Noida1.webp",
    destinationImage: "/assets/propertyimage.jpeg",
    description:
      "Moving from Mumbai to Hyderabad? Share your property details and explore options in your preferred city.",
  },
  {
    id: "delhi-pune",
    origin: "Delhi",
    destination: "Pune",
    originImage: "/assets/gurugoan.jpg",
    destinationImage: "/assets/hero-property-background.jpg",
    description:
      "Looking beyond Delhi? Explore whether a property move to Pune could fit your plans.",
  },
];

function HeroSection() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [locations, setLocations] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const currentJourney = cityJourneys[journeyIndex];

  const tabs = ["Buy", "Rent", "New Launch", "Commercial", "Projects"];

  const mobileIcons = [
    { name: "Buy", icon: <FaHome />, color: "#3465C2" },
    { name: "Rent", icon: <FaBuilding />, color: "#2F5BB0" },
    { name: "New Launch", icon: <FaProjectDiagram />, color: "#294F9A" },
    { name: "Commercial", icon: <FaBriefcase />, color: "#2F5BB0" },
    { name: "Projects", icon: <FaProjectDiagram />, color: "#3465C2" },
  ];

  useEffect(() => {
    fetchLocations();
  }, []);

  useEffect(() => {
    const journeyInterval = setInterval(() => {
      setJourneyIndex((currentIndex) => (currentIndex + 1) % cityJourneys.length);
    }, 6000);

    return () => clearInterval(journeyInterval);
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await axios.get(
        "https://kismatkiproperty-backend.onrender.com/api/properties"
      );
      const uniqueLocations = [...new Set(res.data.map((item) => item.location))];
      setLocations(uniqueLocations);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSearch = () => {
    navigate(`/properties?category=${activeTab}&city=${searchText}`);
  };

  return (
    <section className="hero-container">
      <div className="hero-banner">
        <img
          className="banner-img"
          src="/assets/hero-property-background.jpg"
          alt="Contemporary home with a swimming pool in a landscaped residential setting"
        />
        <div className="banner-overlay"></div>
        <motion.div
          className="hero-content exchange-hero-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="hero-kicker">PROPERTY EXCHANGE ACROSS INDIA</span>
          <h1 className="main-heading">
            Your property. <span>Your next city.</span>
          </h1>
          <p className="hero-description">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currentJourney.id}
                className="hero-dynamic-description"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
              >
                {currentJourney.description}
              </motion.span>
            </AnimatePresence>
          </p>
          <div className="cta-wrapper exchange-hero-actions">
            <Link to="/sell-property" className="hero-primary-cta">
              Start an exchange <FaArrowRight />
            </Link>
            <a href="tel:+918595076589" className="hero-phone-cta">
              <FaPhoneAlt />
              <span><small>Talk to our team</small><strong>+91 85950 76589</strong></span>
            </a>
          </div>
          <p className="hero-disclaimer">
            Potential matches depend on availability, checks and mutual agreement.
          </p>
        </motion.div>
        <div
          className="exchange-visual hero-journey-visual"
          aria-label="Illustrative property exchange journey between Indian cities"
        >
          <div className="exchange-visual-heading">
            <span>ONE PROPERTY. A NEW POSSIBILITY.</span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.strong
                key={currentJourney.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.25 }}
              >
                Imagine the move from {currentJourney.origin} to {currentJourney.destination}
              </motion.strong>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentJourney.id}
              className="exchange-property-pair"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="exchange-property-card">
                <img
                  src={currentJourney.originImage}
                  alt={`Illustrative property in ${currentJourney.origin}`}
                />
                <span>PROPERTY YOU OWN</span>
                <strong>{currentJourney.origin}</strong>
              </div>
              <div className="exchange-connector" aria-hidden="true">
                <FaArrowRight />
              </div>
              <div className="exchange-property-card">
                <img
                  src={currentJourney.destinationImage}
                  alt={`Illustrative property in ${currentJourney.destination}`}
                />
                <span>NEXT CITY</span>
                <strong>{currentJourney.destination}</strong>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="hero-journey-route">
            <span className="hero-journey-route-line" aria-hidden="true" />
            <motion.span
              className="hero-journey-traveller"
              animate={{ left: ["5%", "95%"] }}
              transition={{
                duration: 3.2,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
              aria-hidden="true"
            >
              <FaTruck />
            </motion.span>
            <span className="hero-journey-route-label">
              <FaMapMarkerAlt aria-hidden="true" />
              Explore options across India
            </span>
          </div>
          <div className="exchange-visual-footer">
            <FaHandshake />
            <span>Explore options. Review details. Agree together.</span>
          </div>
        </div>
      </div>

      <div className="search-card-container">
        <motion.div className="search-card">
          <p className="search-card-heading">Find a property</p>
          <div className="search-tabs desktop-only">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => {
                  setActiveTab(tab);
                  navigate(`/properties?category=${tab}`);
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mobile-action-grid">
            <h3 className="mobile-grid-title">
              Browse by category
            </h3>
            <div className="grid-wrapper">
              {mobileIcons.map((item) => (
                <button
                  type="button"
                  key={item.name}
                  className="grid-item"
                  onClick={() => navigate(`/properties?category=${item.name}`)}
                >
                  <div className="grid-icon-box" style={{ color: item.color }}>
                      {item.icon}
                  </div>
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="search-input-group">
            <div className="input-section" style={{ position: "relative" }}>
              <FaSearch className="search-icon-inside" />
              <input
                type="text"
                value={searchText}
                placeholder='Search a city, neighbourhood or project'
                onFocus={() => setShowDropdown(true)}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                  if (e.key === "Escape") setShowDropdown(false);
                }}
              />
              <FaMicrophone className="mic-icon-mobile" />

              {showDropdown && locations.length > 0 && (
                <div
                  className="location-suggestions"
                  style={{
                    position: "absolute",
                    top: "55px",
                    left: 0,
                    width: "100%",
                    background: "#fff",
                    borderRadius: "10px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                    zIndex: 999,
                    maxHeight: "250px",
                    overflowY: "auto",
                  }}
                >
                  {locations
                    .filter((location) =>
                      location.toLowerCase().includes(searchText.toLowerCase())
                    )
                    .map((location) => (
                      <button
                        type="button"
                        key={location}
                        onClick={() => {
                          setSearchText(location);
                          setShowDropdown(false);
                          navigate(
                            `/properties?category=${activeTab}&city=${location}`
                          );
                        }}
                        style={{
                          display: "block",
                          width: "100%",
                          padding: "12px 15px",
                          cursor: "pointer",
                          textAlign: "left",
                          background: "white",
                          border: 0,
                          borderBottom: "1px solid #eee",
                        }}
                      >
                        {location}
                      </button>
                    ))}
                </div>
              )}
            </div>
            <button className="main-search-btn" onClick={handleSearch}>
              Search
            </button>
          </div>
        </motion.div>
      </div>

      <style>{`
        .grid-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          flex-wrap: nowrap;
          overflow-x: auto;
          padding-bottom: 5px;
        }
        .grid-wrapper::-webkit-scrollbar {
          display: none;
        }
        .grid-item {
          min-width: 60px;
          text-align: center;
          flex-shrink: 0;
          cursor: pointer;
          border: 0;
          background: transparent;
          padding: 0;
        }
        .grid-icon-box {
          width: 55px;
          height: 55px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f5f7ff;
          font-size: 22px;
          margin: auto;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        }
        .grid-item span {
          font-size: 12px;
          margin-top: 6px;
          display: block;
          color: #444;
          font-weight: 500;
        }
      `}</style>
    </section>
  );
}

export default HeroSection;