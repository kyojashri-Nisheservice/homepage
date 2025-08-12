import React from "react";

const CartFeeTime = ({ fee, time, isMobile }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: isMobile ? "20px" : "40px",
      fontSize: isMobile ? "10px" : "13px",
      color: "#333",
      marginBottom: "5px",
    }}
  >
    <div>
      <div style={{ fontSize: isMobile ? "10px" : "12px", marginBottom: "7px", color: "#555" }}>
        Regular Fee
      </div>
      <div>
        <b>{fee}</b>
      </div>
    </div>
    <div>
      <div style={{ fontSize: isMobile ? "9px" : "13px", marginBottom: "7px", color: "#555" }}>
        Processing Time
      </div>
      <div>
        <b>{time}</b>
      </div>
    </div>
  </div>
);

export default CartFeeTime;
