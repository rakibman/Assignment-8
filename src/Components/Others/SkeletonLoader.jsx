import React from "react";
import "../../../src/Loader.css";
const SkeletonLoader = () => {
  return (
    <>
      <div className="loading-container">
        <div className="loading-text">
          L<div className="loading-spinner"></div>
          OADING
        </div>
      </div>
    </>

  );
};

export default SkeletonLoader;
