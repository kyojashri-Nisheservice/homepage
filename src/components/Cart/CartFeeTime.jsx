import React from "react";
import { styles } from "./CartStyles";

const CartFeeTime = ({ fee, time, isMobile }) => (
  <div style={styles.feeTimeWrapper(isMobile)}>
    <div>
      <div style={styles.feeTimeLabel(isMobile)}>Regular Fee</div>
      <div style={styles.feeTimeValue(isMobile)}>
        <b>{fee}</b>
      </div>
    </div>
    <div>
      <div style={styles.feeTimeLabel(isMobile)}>Processing Time</div>
      <div style={styles.feeTimeValue(isMobile)}>
        <b>{time}</b>
      </div>
    </div>
  </div>
);

export default CartFeeTime;
