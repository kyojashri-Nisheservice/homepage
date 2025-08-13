import React, { useState, useEffect } from "react";
import Cart from "../Cart/Cart";
import { allCards, allFilters } from "./filterData";
import "./filterCSS.css";

export default function Filter() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCards, setVisibleCards] = useState(6);
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const displayedFilters = showMoreFilters
    ? allFilters
    : allFilters.slice(0, 3);

  const filteredCards =
    selectedCategory === "all"
      ? allCards
      : allCards.filter((card) => card.category === selectedCategory);

  const cardsToShow = filteredCards.slice(0, visibleCards);
const title = "Apply for Official Documents Easily";
const subtitle = "Skip the queues. Apply online for Passport, PAN & more.";
  return (
    <div className="container">
      {/* Filters */}
      <div className={`filters-wrapper ${windowWidth <= 800 ? "mobile" : ""}`}>
        {displayedFilters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => {
              setSelectedCategory(filter.value);
              setVisibleCards(6);
            }}
            className={`filter-button ${
              selectedCategory === filter.value ? "selected" : ""
            } ${windowWidth <= 768 ? "mobile" : ""}`}
          >
            {filter.icon}
            {filter.label}
          </button>
        ))}
        <button
          onClick={() => setShowMoreFilters(!showMoreFilters)}
          className={`more-button ${windowWidth <= 768 ? "mobile" : ""}`}
        >
          {showMoreFilters ? "- Less" : "+ More"}
        </button>
      </div>

      {/* Header */}
     <div className={`header-wrapper ${windowWidth <= 768 ? "mobile" : ""}`}>
  <h4 className={`main-title ${windowWidth <= 768 ? "mobile" : ""}`}>
    {title}
  </h4>
  <p className={`subtitle ${windowWidth <= 768 ? "mobile" : ""}`}>
    {subtitle}
  </p>
</div>

      {/* Cards */}
      <div className={`card-grid ${windowWidth <= 768 ? "mobile" : ""}`}>
        {cardsToShow.map((card) => (
          <div key={card.id} className="responsive-card">
            <Cart {...card} />
          </div>
        ))}
      </div>

      {/* View More / View Less */}
      <div className="view-more-wrapper">
        {visibleCards < filteredCards.length ? (
          <button
            className="view-button"
            onClick={() => setVisibleCards((prev) => prev + 6)}
          >
            View More
          </button>
        ) : (
          filteredCards.length > 6 && (
            <button className="view-button" onClick={() => setVisibleCards(6)}>
              View Less
            </button>
          )
        )}
      </div>
    </div>
  );
}
