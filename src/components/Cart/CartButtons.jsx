import React from "react";
import { FiDownload } from "react-icons/fi";
import { BsCalendarPlus } from "react-icons/bs";

const CartButtons = ({ isMobile }) => (
  <div
    style={{
      display: "flex",
      flexDirection: isMobile ? "column" : "row",
      gap: isMobile ? "8px" : "20px",
      marginTop: "8px",
    }}
  >
    <button
      style={{
        flex: 1,
        backgroundColor: "#f0f0f0",
        border: "none",
        borderRadius: "6px",
        padding: "6px 8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: isMobile ? "10px" : "12px",
        fontWeight: "500",
      }}
    >
      <FiDownload style={{ marginRight: "6px" }} />
      Guide PDF
    </button>
    <button
      style={{
        flex: 1,
        backgroundColor: "#1d1b4f",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        padding: "6px 8px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        fontSize: isMobile ? "10px" : "12px",
        fontWeight: "500",
      }}
    >
      <BsCalendarPlus size={16} style={{ marginRight: "6px" }} />
      Book Now
    </button>
  </div>
);

export default CartButtons;
