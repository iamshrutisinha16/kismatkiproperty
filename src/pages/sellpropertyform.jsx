import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  MapPin,
  IndianRupee,
  Upload,
  Phone,
  User,
  FileText,
  Building2,
  BadgeCheck,
  Clock3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const SellProperty = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    title: "",
    type: "",
    price: "",
    location: "",
    description: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Property Submitted Successfully!");
  };

  return (
    <main className="sell-property-page">
      <section className="sell-property-shell">
        <div className="sell-property-intro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="sell-property-eyebrow">
              <Sparkles size={15} /> PROPERTY SUBMISSION
            </span>
            <h1>Sell or exchange your property</h1>
            <p>
              Share accurate details and our property experts will help you
              reach genuine buyers and explore the right opportunities.
            </p>
          </motion.div>

          <div className="sell-property-trust">
            <span><ShieldCheck size={18} /> Verified process</span>
            <span><Clock3 size={18} /> Quick response</span>
            <span><BadgeCheck size={18} /> Genuine enquiries</span>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="sell-property-card"
        >
          <div className="sell-property-card-heading">
            <div>
              <span>STEP 01</span>
              <h2>Property details</h2>
            </div>
            <small><span /> Your information is kept confidential</small>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="sell-property-grid">
              <div className="sell-property-field">
                <label><User size={18} /> Owner Name</label>
                <input type="text" placeholder="Enter owner name" name="name" onChange={handleChange} required />
              </div>

              <div className="sell-property-field">
                <label><Phone size={18} /> Mobile Number</label>
                <input type="tel" placeholder="Enter 10-digit mobile number" name="phone" pattern="[0-9]{10}" inputMode="numeric" onChange={handleChange} required />
              </div>

              <div className="sell-property-field">
                <label><Home size={18} /> Property Title</label>
                <input type="text" placeholder="For example: 2BHK Flat in Noida" name="title" onChange={handleChange} required />
              </div>

              <div className="sell-property-field">
                <label><Building2 size={18} /> Property Type</label>
                <select name="type" onChange={handleChange} required>
                  <option value="">Select Property Type</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Commercial</option>
                  <option>Plot</option>
                  <option>Office</option>
                </select>
              </div>

              <div className="sell-property-field">
                <label><IndianRupee size={18} /> Expected Price</label>
                <input type="number" placeholder="Enter expected price" name="price" min="0" onChange={handleChange} required />
              </div>

              <div className="sell-property-field">
                <label><MapPin size={18} /> Property Location</label>
                <input type="text" placeholder="For example: Sector 150, Noida" name="location" onChange={handleChange} required />
              </div>

              <div className="sell-property-field sell-property-full">
                <label><Upload size={18} /> Property Image</label>
                <div className="sell-property-upload">
                  <input type="file" name="image" accept="image/*" onChange={handleChange} />
                  <Upload size={25} />
                  <strong>Choose property image</strong>
                  <span>PNG, JPG or JPEG · Recommended 1200 × 800</span>
                </div>
              </div>

              <div className="sell-property-field sell-property-full">
                <label><FileText size={18} /> Property Description</label>
                <textarea rows="5" placeholder="Add size, facing, furnishing, amenities and other important details..." name="description" onChange={handleChange} required></textarea>
              </div>
            </div>

            <div className="sell-property-actions">
              <div className="sell-property-privacy">
                <ShieldCheck size={17} />
                Details are shared only with our property team
              </div>
              <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type="submit">
                Submit Property
                <BadgeCheck size={19} />
              </motion.button>
            </div>
          </form>
        </motion.div>
      </section>
    </main>
  );
};

export default SellProperty;