// Container wrapping the entire review section
export const container = {
  padding: "15px",
  backgroundColor: "#f0f2f5",
  borderRadius: "8px",
  border: "1px solid #ccc",
  margin: "20px auto",
  maxWidth: "900px",
  boxSizing: "border-box",
};

// Heading at the top of the review section
export const headingWrapper = {
  marginBottom: "8px",
  borderBottom: "1px dashed #aaa",
  paddingBottom: "5px",
  fontSize: "clamp(12px, 2.5vw, 16px)",
  fontWeight: 600,
  color: "#333",
};

// Wrapper for all review cards
export const reviewsContainer = {
  display: "flex",
  overflowX: "hidden",
  scrollBehavior: "smooth",
  paddingBottom: "8px",
  gap: "12px",
};

// Single review card style
export const card = (width) => ({
  backgroundColor: "#fff",
  borderRadius: "6px",
  padding: "10px",
  width,
  minWidth: "200px",
  maxWidth: "280px",
  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
  flexShrink: 0,
  fontSize: "12px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxSizing: "border-box",
});

// Star rating style
export const stars = {
  color: "#f2b01e",
  marginBottom: "4px",
  fontSize: "12px",
};

// Wrapper for navigation buttons
export const buttonWrapper = {
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: "6px",
  marginTop: "8px",
};

// Navigation button style
export const buttonStyle = {
  backgroundColor: "#fff",
  border: "1px solid #ccc",
  padding: "6px 12px",
  borderRadius: "20px",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "12px",
  transition: "background-color 0.2s ease",
};

