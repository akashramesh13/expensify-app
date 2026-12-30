import React from "react";
import './LoadingPage.scss';

const LoadingPage = () => (
  <div className="loader">
    <div className="loader-dots" role="status" aria-label="Loading">
      <span /><span /><span />
    </div>
  </div>
);

export default LoadingPage;
