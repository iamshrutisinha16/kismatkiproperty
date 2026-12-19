import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaUser,
  FaPhoneAlt,
  FaEnvelope,
  FaPaperPlane,
  FaCheckCircle,
  FaChevronDown,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import userApi from "../../userApi";
import "./FaqAndBlog.css";

const FaqAndInquiryForm = () => {
  const [activeFaq, setActiveFaq] = useState(0);
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [authRequested, setAuthRequested] = useState(false);
  const legalFaqs = [
    {
      q: "How is a property exchange legally completed?",
      a: "Once both parties agree on the properties and terms, have a local property lawyer prepare or review the written transfer documents. Registration, stamp duty and other formalities depend on applicable law, state rules and the transaction structure. Confirm the requirements with a local lawyer or Sub-Registrar before signing or transferring possession.",
    },
    {
      q: "What legal checks should I complete before agreeing?",
      a: "Ask an independent property lawyer to verify ownership and title records, encumbrances, pending disputes, approvals, land use, taxes or other dues, and possession status. The records and checks required can vary by property and location.",
    },
    {
      q: "Can properties with different values still be exchanged?",
      a: "The parties may discuss a payment to balance a value difference, if permitted and properly documented. Consider independent valuations and get professional advice on the legal and tax treatment before agreeing to any amount.",
    },
    {
      q: "What taxes, stamp duty or registration charges will apply?",
      a: "Charges and tax treatment vary by state, property and transaction structure, and may change over time. Ask a local property lawyer and tax professional for a current, written estimate before you sign.",
    },
    {
      q: "Does Kismat Ki Property guarantee an exchange or provide legal advice?",
      a: "No. A potential match or completed exchange is not guaranteed. Each party should independently verify the property, obtain professional legal and tax advice, and proceed only after agreeing to the terms. Website information is general and is not legal or tax advice.",
    },
  ];

  return (
    <>

      {/* ================= FAQ SECTION ================= */}

      <section
        id="faq"
        className="faq-legal-section"
      >
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="faq-legal-heading"
          >
            <span>LEGAL &amp; PROCESS FAQS</span>
            <h2>Know the checks before you exchange</h2>
            <p>
              Property transfers have important legal and financial steps. Get
              independent advice for your property and location before proceeding.
            </p>
          </motion.div>

          <div className="row g-4 align-items-stretch">
            <div className="col-md-7">
              <div className="faq-legal-list">
                {legalFaqs.map((item, index) => {
                  const isOpen = activeFaq === index;

                  return (
                    <motion.article
                      className={`faq-legal-item${isOpen ? " is-open" : ""}`}
                      key={item.q}
                      initial={{ opacity: 0, x: -18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.06 }}
                      viewport={{ once: true, amount: 0.15 }}
                    >
                      <h3 className="faq-legal-question-heading">
                        <button
                          id={`faq-question-${index}`}
                          className="faq-legal-question"
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${index}`}
                          onClick={() => setActiveFaq(isOpen ? null : index)}
                        >
                          <span className="faq-legal-question-text">
                            <span className="faq-legal-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {item.q}
                          </span>
                          <FaChevronDown
                            className="faq-legal-chevron"
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`faq-answer-${index}`}
                            className="faq-legal-answer"
                            role="region"
                            aria-labelledby={`faq-question-${index}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                          >
                            <p>{item.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  );
                })}
              </div>
            </div>

            <div className="col-md-5">
              <motion.aside
                className="faq-legal-visual"
                initial={{ opacity: 0, x: 22 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55 }}
                viewport={{ once: true }}
              >
                <img
                  src="/assets/vasant%20vihar.jpg"
                  alt="Modern residential property at dusk"
                  loading="lazy"
                />
                <div className="faq-legal-visual-overlay" />
                <div className="faq-legal-badge">
                  <FaCheckCircle aria-hidden="true" />
                  <span>Independent checks matter</span>
                </div>
                <div className="faq-legal-visual-copy">
                  <span>BEFORE YOU SIGN</span>
                  <h3>Verify the property. Review every term.</h3>
                  <p>
                    Have ownership, approvals, dues and transfer documents checked
                    by qualified local professionals.
                  </p>
                </div>
              </motion.aside>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INQUIRY FORM SECTION ================= */}

      <section
        id="property-inquiry"
        className="property-inquiry-section"
      >
        <img
          className="property-inquiry-watermark"
          src="/assets/herobanner.png"
          alt=""
          aria-hidden="true"
        />

        <div className="container property-inquiry-container">

          <div className="property-inquiry-grid">

            {/* LEFT CONTENT */}
            <div className="property-inquiry-copy">

              <motion.div
                initial={{
                  opacity: 0,
                  x: -50,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  duration: 0.7,
                }}
                viewport={{ once: true }}
              >

                <span className="property-inquiry-eyebrow">
                  PROPERTY INQUIRY
                </span>

                <h2 className="property-inquiry-title">
                  Find your next opportunity
                </h2>

                <p className="property-inquiry-description">
                  Tell us what you own and where you want to go. Our team will help you explore the next step.
                </p>

              </motion.div>

            </div>

            {/* RIGHT FORM */}
            <div className="property-inquiry-form-column">

              {!sessionStorage.getItem("userToken") && authRequested ? (
                <div className="property-inquiry-restricted">
                  <span className="property-inquiry-restricted-badge">PROPERTY INQUIRY</span>
                  <h3>Sign in to send an inquiry</h3>
                  <p>
                    Sign in or create an account to send your inquiry to our property team.
                  </p>
                  <div className="property-inquiry-auth-actions">
                    <Link
                      to="/login"
                      state={{ from: { pathname: "/", hash: "#property-inquiry" } }}
                      className="property-inquiry-auth-primary"
                    >
                      Sign in
                    </Link>
                    <Link
                      to="/signup"
                      state={{ from: { pathname: "/", hash: "#property-inquiry" } }}
                      className="property-inquiry-auth-secondary"
                    >
                      Create account
                    </Link>
                  </div>
                </div>
              ) : (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.7,
                }}
                viewport={{ once: true }}
                className="property-inquiry-card"
              >
                {/* FORM HEADER */}
                <div className="property-inquiry-card-header">
                  <span>START A CONVERSATION</span>

                  <h3>
                    Tell us about your next move
                  </h3>

                  <p>
                    Share a few details and our team will help you explore the next step.
                  </p>

                </div>

                {/* FORM */}
                <div className="property-inquiry-form-body">

                  <form
                    onSubmit={async (e) => {

                      e.preventDefault();

                      const formData = {
                        name: e.target.name.value,
                        phone: e.target.phone.value,
                        email: e.target.email.value,
                        message: e.target.message.value,
                      };

                      if (!sessionStorage.getItem("userToken")) {
                        setAuthRequested(true);
                        return;
                      }

                      setInquirySubmitting(true);

                      try {

                        const response = await userApi.post("/inquiry", formData);
                        alert(response.data.message || "Inquiry submitted successfully.");
                        e.target.reset();

                      } catch (error) {

                        console.error(error);
                        alert(
                          error.response?.data?.message ||
                          "Inquiry submit nahi ho payi. Dobara try karein."
                        );
                      } finally {
                        setInquirySubmitting(false);

                      }
                    }}
                  >

                    <div className="row g-4">

                      {/* NAME */}
                      <div className="col-md-6">

                        <label htmlFor="inquiry-name" className="property-inquiry-label">
                          Full Name
                        </label>

                        <div className="input-group property-inquiry-input-group">

                          <span className="input-group-text property-inquiry-input-icon">
                            <FaUser />
                          </span>

                          <input
                            id="inquiry-name"
                            type="text"
                            name="name"
                            className="form-control property-inquiry-input"
                            placeholder="Enter your name"
                            required
                          />

                        </div>

                      </div>

                      {/* PHONE */}
                      <div className="col-md-6">

                        <label htmlFor="inquiry-phone" className="property-inquiry-label">
                          Phone Number
                        </label>

                        <div className="input-group property-inquiry-input-group">

                          <span className="input-group-text property-inquiry-input-icon">
                            <FaPhoneAlt />
                          </span>

                          <input
                            id="inquiry-phone"
                            type="tel"
                            name="phone"
                            className="form-control property-inquiry-input"
                            placeholder="Enter phone number"
                            required
                          />

                        </div>

                      </div>

                      {/* EMAIL */}
                      <div className="col-12">

                        <label htmlFor="inquiry-email" className="property-inquiry-label">
                          Email Address
                        </label>

                        <div className="input-group property-inquiry-input-group">

                          <span className="input-group-text property-inquiry-input-icon">
                            <FaEnvelope />
                          </span>

                          <input
                            id="inquiry-email"
                            type="email"
                            name="email"
                            className="form-control property-inquiry-input"
                            defaultValue={sessionStorage.getItem("userEmail") || ""}
                            readOnly={Boolean(sessionStorage.getItem("userToken"))}
                            required
                          />

                        </div>

                      </div>

                      {/* MESSAGE */}
                      <div className="col-12">

                        <label htmlFor="inquiry-message" className="property-inquiry-label">
                          Your property and preferred destination
                        </label>

                        <textarea
                          id="inquiry-message"
                          name="message"
                          rows="5"
                          className="form-control property-inquiry-input property-inquiry-textarea"
                          placeholder="Property location, expected value and where you want to move..."
                          required
                        ></textarea>

                      </div>

                      {/* BUTTON */}
                      <div className="col-12">

                        <motion.button
                          whileHover={{
                            scale: 1.03,
                          }}
                          whileTap={{
                            scale: 0.97,
                          }}
                          type="submit"
                          className="property-inquiry-submit"
                          disabled={inquirySubmitting}
                        >

                          <FaPaperPlane className="me-2" />

                          {inquirySubmitting ? "Submitting..." : "Submit Inquiry"}

                        </motion.button>

                      </div>

                    </div>

                  </form>

                </div>

              </motion.div>
              )}

            </div>

          </div>

        </div>

      </section>

    </>
  );
};

export default FaqAndInquiryForm;
