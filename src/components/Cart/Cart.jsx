import React, { useState, useEffect } from "react";
import { styles } from "./CartStyles";
import CartButtons from "./CartButtons";
import CartFeeTime from "./CartFeeTime";
import CartRequiredDocs from "./CartRequiredDocs";

const Cart = ({ title, description, fee, time, requiredDocs, image }) => {
  const [showAllDocs, setShowAllDocs] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const toggleDocs = () => setShowAllDocs((prev) => !prev);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth <= 768;
  const visibleDocs = showAllDocs ? requiredDocs : requiredDocs.slice(0, 4);

  return (
    <div style={styles.card(isMobile)}>
      {/* Title + Image */}
      <div style={styles.topRow(windowWidth)}>
        <div style={styles.title(isMobile)}>{title}</div>
        <img src={image} alt={title} style={styles.image} />
      </div>

      {/* Description */}
      <p style={styles.description(isMobile)}>{description}</p>

      {/* Fee & Time */}
      <CartFeeTime fee={fee} time={time} isMobile={isMobile} />

      {/* Required Docs */}
      <CartRequiredDocs
        visibleDocs={visibleDocs}
        requiredDocs={requiredDocs}
        toggleDocs={toggleDocs}
        showAllDocs={showAllDocs}
        isMobile={isMobile}
      />

      {/* Buttons */}
      <CartButtons isMobile={isMobile} />
    </div>
  );
};

export default Cart;
