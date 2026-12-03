import { useState } from "react";
import { Link } from "react-router-dom";
import "./BackButton.css";

function BackButton(slug) {
  return (
    <Link to={`/slug`}  className="backButton"><img src="/portfolio/images/icons/back.png"/>Back</Link>
  );
}

export default BackButton;