import React from "react";

const Loader = () => {
  return (
    <div
      style={{
        width: "40px",
        height: "40px",
        border: "5px solid #ffa000",
        borderTop: "5px solid transparent",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
      }}
    >
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Loader;
