export const containerStyle = {
  width: "100%",
  backgroundColor: "#fff",
  padding: "40px 0",
};

export const filtersWrapper = (windowWidth) => ({
  display: "flex",
  flexWrap: "nowrap",
  overflowX: "auto",
  gap: windowWidth <= 800 ? "4px" : "12px",
  padding: "0 20px",
  marginBottom: "30px",
  justifyContent: windowWidth > 700 ? "center" : "flex-start",
});

export const filterButton = (selected, windowWidth) => ({
  display: "flex",
  alignItems: "center",
  gap: "6px",
  padding: windowWidth <= 768 ? "5px 10px" : "6px 14px",
  borderRadius: "9999px",
  border: selected ? "2px solid #1a1a40" : "1px solid #ccc",
  backgroundColor: selected ? "#e0e0f8" : "#e6e9f0",
  color: "#1a1a40",
  fontWeight: "500",
  fontSize: "13px",
  whiteSpace: "nowrap",
  cursor: "pointer",
  flexShrink: 0,
});

export const moreButton = (windowWidth) => ({
  padding: windowWidth <= 768 ? "5px 10px" : "6px 14px",
  borderRadius: "9999px",
  border: "1px solid #ccc",
  backgroundColor: "#f0f0f0",
  color: "#1a1a40",
  fontWeight: "500",
  fontSize: "13px",
  cursor: "pointer",
  flexShrink: 0,
  whiteSpace: "nowrap",
});

export const headerWrapper = {
  textAlign: "center",
  marginBottom: "20px",
  padding: "0 20px",
};

export const cardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  gap: "75px 35px",
  padding: "0 10px",
  margin: "0 auto",
  maxWidth: "900px",
};

export const viewButton = {
  padding: "8px 16px",
  backgroundColor: "#1a1a40",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
