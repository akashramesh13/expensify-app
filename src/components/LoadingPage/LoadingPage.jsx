import React from "react";
import './LoadingPage.scss';

const LoadingPage = () => (
  <div className="loader">
    <div className="loader-dots" role="status" aria-label="Loading">
      <span /><span /><span />
    </div>
    <p className="loading-text">Loading</p>
  </div>
);

export default LoadingPage;
