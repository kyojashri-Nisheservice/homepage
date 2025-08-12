import React, { useRef, useEffect } from "react";
import { reviews } from "./reviewsData";
import "./reviewStyles.css"; // For styling

export default function ReviewList() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollBy({
          left: 300, // Adjust card width
          behavior: "smooth",
        });
      }
    }, 2000); // every 2 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="review-section">
      <h2>See Why Users Trust Us</h2>
      <div className="review-container" ref={scrollRef}>
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <div className="stars">{"⭐".repeat(review.stars)}</div>
            <h3>{review.title}</h3>
            <p>{review.details}</p>
            <p className="author">— {review.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
