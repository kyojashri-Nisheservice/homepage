import React, { useRef, useEffect } from "react";
import {reviews} from "./reviewsData"; // <-- Import reviews list
import "./Review.css";

const Review = () => {
  const scrollRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      if (scrollRef.current) {
        const { scrollLeft, clientWidth, scrollWidth } = scrollRef.current;
        const nextScroll = scrollLeft + clientWidth;
        scrollRef.current.scrollTo({
          left: nextScroll >= scrollWidth ? 0 : nextScroll,
          behavior: "smooth"
        });
      }
    }, 1800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="review-section">
      <div className="review-header">
        <h2 className="review-heading">See Why Users Trust Us</h2>
      </div>

      <div className="review-container" ref={scrollRef}>
        {reviews.map((r, index) => (
          <div className="review-card" key={index}>
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <div className="review-title">"{r.title}"</div>
            <div className="review-text">{r.details}</div>
            <div className="author">— {r.author}</div>
          </div>
        ))}
      </div>

      <div className="review-footer">
        <button className="review-button">Tell Us What You Think →</button>
      </div>
    </div>
  );
};

export default Review;
