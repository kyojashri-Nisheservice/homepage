// styles.jsx
export const styles = {
  // ==== Card Container ====
  card: (isMobile) => ({
    backgroundColor: "#fff",
    borderRadius: "0px",
    padding: isMobile ? "0px" : "18px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    justifyContent: isMobile ? "center" : "space-between",
    marginBottom: isMobile ? "0px" : "12px",
    width: isMobile ? "100%" : "230px",
    gap: "2px",
    minHeight: isMobile ? "250px" : "103%",
  }),

  container: (windowWidth) => ({
    display: "grid",
    gridTemplateColumns:
      windowWidth <= 768
        ? "repeat(2, 1fr)"
        : "repeat(auto-fill, minmax(260px, 1fr))",
    padding: "0px",
    justifyContent: "center",
    boxSizing: "border-box",
    ...(windowWidth > 768 && { gap: "12px" }),
  }),

  topRow: () => ({
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: "0px",
    gap: "10px",
  }),

  title: (isMobile) => ({
    fontSize: isMobile ? "10px" : "13px",
    fontWeight: "700",
    color: "#000",
    flex: "1",
    marginBottom: "0px",
    lineHeight: isMobile ? "1.2" : "1.3",
    whiteSpace: "wrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  }),

  image: {
    width: "60px",
    height: "30px",
    objectFit: "contain",
    borderRadius: "4px",
    marginBottom: "0px",
    flexShrink: 0,
  },

  description: (isMobile) => ({
    fontSize: isMobile ? "10px" : "12px",
    lineHeight: isMobile ? "1.2" : "1.4",
    color: "#333",
    marginTop: "0px",
    marginBottom: isMobile ? "3px" : "12px",
  }),

  // ==== CartButtons ====
  buttonsWrapper: (isMobile) => ({
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    gap: isMobile ? "8px" : "20px",
    marginTop: "8px",
  }),

  buttonsInner: {
    display: "flex",
    gap: "15px",
    width: "100%",
  },

  guideButton: (isMobile) => ({
    flex: 1,
    backgroundColor: "#f0f0f0",
    border: "none",
    borderRadius: "6px",
    padding: isMobile ? "4px 6px" : "6px 8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: isMobile ? "10px" : "12px",
    fontWeight: "500",
  }),

  bookButton: (isMobile) => ({
    flex: 1,
    backgroundColor: "#1d1b4f",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    padding: isMobile ? "4px 6px" : "6px 8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: isMobile ? "10px" : "12px",
    fontWeight: "500",
  }),

  // ==== CartFeeTime ====
  feeTimeWrapper: (isMobile) => ({
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: isMobile ? "20px" : "20px",
    fontSize: isMobile ? "10px" : "13px",
    color: "#333",
    marginBottom: "5px",
  }),

  feeTimeLabel: (isMobile) => ({
    fontSize: isMobile ? "10px" : "12px",
    marginBottom: "7px",
    color: "#555",
  }),

  feeTimeValue: (isMobile) => ({
    marginBottom: isMobile ? "7px" : "9px",
  }),
   // === Icon styles ===
  guideIcon: {
    marginRight: "4px",
  },
  bookIcon: {
    marginRight: "4px",
  },

  // Icon size helpers
  iconSizes: (isMobile) => ({
    guide: isMobile ? 12 : 14,
    book: isMobile ? 14 : 16,
  }),

  // ==== CartRequiredDocs ====
  requiredDocsWrapper: (isMobile) => ({
    marginBottom: "10px",
    fontSize: isMobile ? "9px" : "10px",
  }),

  requiredDocsLabel: (isMobile) => ({
    fontSize: isMobile ? "9px" : "12px",
    color: "#555",
  }),

  requiredDocsList: {
    display: "flex",
    flexWrap: "wrap",
    gap: "4px",
    marginTop: "4px",
  },

  requiredDocItem: (isMobile) => ({
    backgroundColor: "#fff9f9ff",
    borderRadius: "3px",
    padding: isMobile ? "2px 4px" : "3px 6px",
    fontSize: isMobile ? "9px" : "11px",
  }),

  toggleDocs: (isMobile) => ({
    color: "#1d1b4f",
    cursor: "pointer",
    fontSize: isMobile ? "9px" : "11px",
    alignSelf: "center",
  }),
};
