import React from "react";

export default function ButtonLoder() {
  return (
    <div
      style={{
        display: "flex",
        width: "80%",
        justifyContent: "space-around",
        alignItems: "center",
        color: "#19062a",
      }}
    >
      <i className="fa fa-spinner fa-spin" />
    </div>
  );
}
