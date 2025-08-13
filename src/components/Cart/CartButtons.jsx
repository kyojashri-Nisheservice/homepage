import React from "react";
import { FiDownload } from "react-icons/fi";
import { BsCalendarPlus } from "react-icons/bs";
import { styles } from "./CartStyles";

const CartButtons = ({ isMobile }) => {
  const { guide, book } = styles.iconSizes(isMobile);

  return (
    <div style={styles.buttonsWrapper(isMobile)}>
      <div style={styles.buttonsInner}>
        <button style={styles.guideButton(isMobile)}>
          <FiDownload style={styles.guideIcon} size={guide} />
          Guide PDF
        </button>
        <button style={styles.bookButton(isMobile)}>
          <BsCalendarPlus style={styles.bookIcon} size={book} />
          Book Now
        </button>
      </div>
    </div>
  );
};

export default CartButtons;
