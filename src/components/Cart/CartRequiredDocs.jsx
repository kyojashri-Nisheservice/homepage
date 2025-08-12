import React from "react";

const CartRequiredDocs = ({ visibleDocs, requiredDocs, toggleDocs, showAllDocs, isMobile }) => (
  <div style={{ marginBottom: "10px", fontSize: isMobile ? "9px" : "10px" }}>
    <span style={{ fontSize: isMobile ? "9px" : "12px", color: "#555" }}>Required documents:</span>
    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", marginTop: "4px" }}>
      {visibleDocs.map((doc, index) => (
        <div
          key={index}
          style={{
            backgroundColor: "#fff9f9ff",
            borderRadius: "3px",
            padding: isMobile ? "2px 4px" : "3px 6px",
            fontSize: isMobile ? "9px" : "11px",
          }}
        >
          {doc}
        </div>
      ))}
      {requiredDocs.length > 4 && (
        <div
          onClick={toggleDocs}
          style={{
            color: "#1d1b4f",
            cursor: "pointer",
            fontSize: isMobile ? "9px" : "11px",
            alignSelf: "center",
          }}
        >
          {showAllDocs ? "-less" : "+more"}
        </div>
      )}
    </div>
  </div>
);

export default CartRequiredDocs;
