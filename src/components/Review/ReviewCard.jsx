import React from "react";

const Review = () => {
  const container = {
    padding: "15px",
    backgroundColor: "#f0f2f5",
    borderRadius: "8px",
    border: "1px solid #ccc",
    margin: "20px auto",
    maxWidth: "900px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const heading = {
    fontSize: "clamp(12px, 2.5vw, 16px)",
    fontWeight: 600,
  };

  const buttonStyle = {
    backgroundColor: "#fff",
    border: "1px solid #ccc",
    padding: "6px 12px",
    borderRadius: "20px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "12px",
  };

  return (
    <div style={container}>
      <div style={heading}>See Why Users Trust Us</div>
      <button style={buttonStyle}>Tell Us What You Think →</button>
    </div>
  );
};

export default Review;
