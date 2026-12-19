import React, { useCallback, useEffect, useState } from "react";
import { Button, Container, Modal } from "react-bootstrap";
import { BedDouble, MapPin, Search, X } from "lucide-react";
import api from "../../api";
import "./Claasified.css";

const PremiumClassifieds = () => {
  const [ads, setAds] = useState([]);
  const [search, setSearch] = useState("");
  const [searchedTerm, setSearchedTerm] = useState("");
  const [selectedImg, setSelectedImg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAds = useCallback(async (keyword = "") => {
    setLoading(true);
    setError("");
    setSearchedTerm(keyword);

    try {
      const response = await api.get("/classified", {
        params: keyword ? { search: keyword } : {},
      });
      setAds(Array.isArray(response.data) ? response.data : []);
    } catch (fetchError) {
      console.error("Classified listings error:", fetchError);
      setError("Classified listings load nahi ho payi. Dobara try karein.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAds();
  }, [fetchAds]);

  const handleSearch = (event) => {
    event.preventDefault();
    fetchAds(search.trim());
  };

  const clearSearch = () => {
    setSearch("");
    fetchAds();
  };

  return (
    <main className="classified-page">
      <section className="classified-hero">
        <Container className="classified-hero-inner">
          <span className="classified-eyebrow">PROPERTY COMMUNITY</span>
          <h1>Classified Properties</h1>
          <p>Find property deals and requirements shared by our community.</p>

          <form
            className="classified-search"
            role="search"
            onSubmit={handleSearch}
          >
            <label className="classified-visually-hidden" htmlFor="classified-search-input">
              Search classified listings
            </label>
            <Search aria-hidden="true" size={21} />
            <input
              id="classified-search-input"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title, location, price, agent or bedrooms"
              maxLength={100}
            />
            {search && (
              <button
                type="button"
                className="classified-clear-button"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}
            <Button type="submit" className="classified-search-button" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </Button>
          </form>
          <p className="classified-search-help">
            Search by listing title, location, price, agent, contact number or bedroom count.
          </p>
        </Container>
      </section>

      <section className="classified-results-section">
        <Container>
          {!loading && !error && (
            <div className="classified-results-heading">
              <h2>{searchedTerm ? "Search results" : "Latest listings"}</h2>
              <span>
                {ads.length} {ads.length === 1 ? "listing" : "listings"}
                {searchedTerm ? ` for “${searchedTerm}”` : ""}
              </span>
            </div>
          )}

          {loading && (
            <div className="classified-state" role="status">
              <span className="classified-spinner" />
              <p>Loading classified listings...</p>
            </div>
          )}

          {!loading && error && (
            <div className="classified-state" role="alert">
              <p>{error}</p>
              <Button variant="primary" onClick={() => fetchAds(searchedTerm)}>
                Try again
              </Button>
            </div>
          )}

          {!loading && !error && ads.length === 0 && (
            <div className="classified-state classified-empty-state">
              <Search size={30} aria-hidden="true" />
              <h3>No matching listings</h3>
              <p>
                {searchedTerm
                  ? "Try another keyword or clear your search."
                  : "There are no classified listings available right now."}
              </p>
              {searchedTerm && (
                <Button variant="outline-primary" onClick={clearSearch}>
                  Show all listings
                </Button>
              )}
            </div>
          )}

          {!loading && !error && ads.length > 0 && (
            <div className="classified-grid">
              {ads.map((ad) => {
                const contact = Array.isArray(ad.contact) ? ad.contact[0] : ad.contact;
                const phone = contact ? String(contact).replace(/\D/g, "") : "";

                return (
                  <article className="classified-card" key={ad._id}>
                    <button
                      type="button"
                      className="classified-image-button"
                      onClick={() => setSelectedImg(ad.image)}
                      aria-label={`View image of ${ad.title || "classified property"}`}
                    >
                      <img
                        src={ad.image || "/assets/propertyimage.jpeg"}
                        alt={ad.title || "Classified property"}
                        loading="lazy"
                      />
                      <span className="classified-image-label">Community listing</span>
                    </button>

                    <div className="classified-card-body">
                      <h3>{ad.title || "Property listing"}</h3>
                      <p className="classified-location">
                        <MapPin size={16} aria-hidden="true" />
                        <span>{ad.location || "Location on request"}</span>
                      </p>

                      <div className="classified-card-meta">
                        <span><BedDouble size={16} aria-hidden="true" /> {ad.bedrooms || "N/A"} bedrooms</span>
                        <strong>{ad.price ? `₹ ${ad.price}` : "Price on request"}</strong>
                      </div>

                      <p className="classified-agent">
                        Contact: {ad.agent || "Kismat Ki Property"}
                      </p>

                      <div className="classified-card-actions">
                        {phone ? (
                          <>
                            <a
                              className="classified-action classified-whatsapp"
                              href={`https://wa.me/${phone}`}
                              target="_blank"
                              rel="noreferrer"
                            >
                              WhatsApp
                            </a>
                            <a className="classified-action classified-call" href={`tel:${contact}`}>
                              Call
                            </a>
                          </>
                        ) : (
                          <span className="classified-no-contact">
                            Contact details available on request
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      <Modal show={!!selectedImg} onHide={() => setSelectedImg(null)} centered>
        <Modal.Body className="p-0">
          {selectedImg && (
            <img src={selectedImg} alt="Classified property preview" className="w-100" />
          )}
        </Modal.Body>
      </Modal>
    </main>
  );
};

export default PremiumClassifieds;
