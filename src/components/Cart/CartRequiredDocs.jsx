import React from "react";
import { styles } from "./CartStyles";

const CartRequiredDocs = ({
  visibleDocs,
  requiredDocs,
  toggleDocs,
  showAllDocs,
  isMobile,
}) => (
  <div style={styles.requiredDocsWrapper(isMobile)}>
    <span style={styles.requiredDocsLabel(isMobile)}>Required documents:</span>
    <div style={styles.requiredDocsList}>
      {visibleDocs.map((doc, index) => (
        <div key={index} style={styles.requiredDocItem(isMobile)}>
          {doc}
        </div>
      ))}
      {requiredDocs.length > 4 && (
        <div style={styles.toggleDocs(isMobile)} onClick={toggleDocs}>
          {showAllDocs ? "-less" : "+more"}
        </div>
      )}
    </div>
  </div>
);

export default CartRequiredDocs;
