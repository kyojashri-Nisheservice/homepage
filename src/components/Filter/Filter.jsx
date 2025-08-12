
import React, { useState, useEffect } from "react";
import Cart from "../Cart/Cart";
import { allCards, allFilters } from "./filterData";
import {
  containerStyle,
  filtersWrapper,
  filterButton,
  moreButton,
  headerWrapper,
  cardGrid,
  viewButton,
} from "./filterStyles";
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

  return (
    <div style={containerStyle}>
      {/* Filters */}
      <div style={filtersWrapper(windowWidth)}>
        {displayedFilters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => {
              setSelectedCategory(filter.value);
              setVisibleCards(6);
            }}
            style={filterButton(selectedCategory === filter.value, windowWidth)}
          >
            {filter.icon}
            {filter.label}
          </button>
        ))}
        <button
          onClick={() => setShowMoreFilters(!showMoreFilters)}
          style={moreButton(windowWidth)}
        >
          {showMoreFilters ? "- Less" : "+ More"}
        </button>
      </div>

      {/* Header */}
      <div style={headerWrapper}>
        <h4 style={{ margin: 0, color: "#1a1a40" }}>
          Apply for Official Documents Easily
        </h4>
        <p
          style={{
            color: "#555",
            marginTop: "12px",
            fontSize: "16px",
            fontWeight: "500",
            lineHeight: "1.2",
            textAlign: "center",
            margin: "0 auto",
            maxWidth: "100%",
            whiteSpace: "wrap",
          }}
        >
          Skip the queues. Apply online for Passport, PAN & more.
        </p>
      </div>

      {/* Cards */}
      <div style={cardGrid}>
        {cardsToShow.map((card) => (
          <div
            key={card.id}
            className="responsive-card"
            style={{
              justifySelf: "center",
              transform: "scale(1)",
              transformOrigin: "top center",
            }}
          >
            <Cart {...card} />
          </div>
        ))}
      </div>

      {/* View More / View Less */}
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        {visibleCards < filteredCards.length ? (
          <button style={{ ...viewButton, marginTop: "30px" }} onClick={() => setVisibleCards((prev) => prev + 6)}>
            View More
          </button>
        ) : (
          filteredCards.length > 6 && (
            <button style={viewButton} onClick={() => setVisibleCards(6)}>
              View Less
            </button>
          )
        )}
      </div>
    </div>
  );
}
