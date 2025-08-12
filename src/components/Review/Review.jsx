import React, { useRef, useState, useEffect } from "react";
import { reviews } from "./reviewsData";
import * as styles from "./reviewStyles";

const Review = () => {
  const scrollRef = useRef();
  const [cardWidth, setCardWidth] = useState(getCardWidth());

  useEffect(() => {
    const handleResize = () => setCardWidth(getCardWidth());
    window.addEventListener("resize", handleResize);

    const interval = setInterval(() => {
      if (!scrollRef.current) return;
      const container = scrollRef.current;
      const scrollAmount = parseInt(cardWidth) + 12; // card width + gap
      if (container.scrollLeft + container.offsetWidth >= container.scrollWidth) {
        container.scrollTo({ left: 0, behavior: "smooth" }); // loop to start
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }, 1800);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearInterval(interval);
    };
  }, [cardWidth]);

  return (
    <div style={styles.container}>
      <div style={styles.headingWrapper}>See Why Users Trust Us</div>
      <div style={styles.reviewsContainer} ref={scrollRef}>
        {reviews.map((r, idx) => (
          <div key={idx} style={styles.card(cardWidth)}>
            <div style={styles.stars}>{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div>
            <div style={{ fontWeight: 600 }}>{r.title}</div>
            <div style={{ margin: "4px 0" }}>{r.details}</div>
            <div style={{ fontSize: "11px", color: "#555" }}>— {r.author}</div>
          </div>
        ))}
      </div>
      <div style={styles.buttonWrapper}>
        <button style={styles.buttonStyle}>Tell Us What You Think →</button>
      </div>
    </div>
  );
};

function getCardWidth() {
  if (window.innerWidth < 480) return "200px";
  if (window.innerWidth < 768) return "220px";
  return "250px";
}

export default Review;
