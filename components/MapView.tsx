import React, { useState } from "react";
import "./MapView.css";

const MapView: React.FC = () => {
  const [isInteractive, setIsInteractive] = useState(false);

  return (
    <div
      className="map-area"
      style={{ position: "relative", height: "400px" }}
      onClick={() => setIsInteractive(true)}
    >
      {!isInteractive && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 2,
            background: "transparent",
            cursor: "pointer",
          }}
        />
      )}

      <iframe
        title="Map"
        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d120000!2d74.0!3d20.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
};

export default MapView;
