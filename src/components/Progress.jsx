import React from "react";

function ProgressBar({ progress }) {
  return (
    <div style={{ background: "#ddd", borderRadius: "5px", height: "20px", width: "100%" }}>
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: progress >= 100 ? "green" : "blue",
          borderRadius: "5px",
        }}
      />
    </div>
  );
}

export default ProgressBar;
