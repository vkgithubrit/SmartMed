
// src/pages/PredictorsPage.jsx
import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Card from "../components/Card";
import heartImage from "../assets/heart.png";
import lungImage from "../assets/lung.png";
import diabetesImage from "../assets/diabetes.png";
import breastImage from "../assets/breast.png";
import parkinsonsImage from "../assets/parkinsons.png"; // <-- add this image to your assets
import { UserContext } from "../context/UserContext";
import "../App.css";

function PredictorsPage() {
  const { userInfo } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLinkClick = (path) => {
    if (userInfo) {
      navigate(path);
    } else {
      toast.info("Please log in to access this predictor.");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    }
  };

  return (
    <div className="predictor-container">
      <ToastContainer />
      <p className="description">
        The Comprehensive Health Diagnostics Suite utilizes advanced AI
        technology for early detection and precise prediction of breast cancer,
        lung cancer, heart disease, diabetes and Parkinson's disease. By leveraging
        sophisticated algorithms and extensive datasets, our system identifies these
        conditions early, enabling timely interventions and personalized treatments.
        Our mission is to transform healthcare into a predictive and personalized
        experience, fostering a healthier future for all by reducing the burden of
        these diseases and enhancing quality of life.
      </p>

      <div className="card-container">
        <div
          onClick={() => handleLinkClick("/predictors/heart")}
          className="card"
          style={{ textDecoration: "none" }}
        >
          <Card
            image={heartImage}
            title="Heart Disease"
            description="Guarding Hearts: AI solutions for accurate prediction and early intervention in heart disease."
          />
        </div>

        <div
          onClick={() => handleLinkClick("/predictors/lung")}
          className="card"
          style={{ textDecoration: "none" }}
        >
          <Card
            image={lungImage}
            title="Lung Cancer"
            description="Clearing the Air: AI-driven insights for proactive lung cancer prediction and care."
          />
        </div>

        <div
          onClick={() => handleLinkClick("/predictors/breast")}
          className="card"
          style={{ textDecoration: "none" }}
        >
          <Card
            image={breastImage}
            title="Breast Cancer"
            description="Beyond Detection: AI innovation for early, precise breast cancer prediction and care."
          />
        </div>

        <div
          onClick={() => handleLinkClick("/predictors/diabetes")}
          className="card"
          style={{ textDecoration: "none" }}
        >
          <Card
            image={diabetesImage}
            title="Diabetes"
            description="Empowering Health: AI solutions for precise diabetes prediction and proactive wellness."
          />
        </div>

        {/* Parkinson's card */}
        <div
          onClick={() => handleLinkClick("/predictors/parkinsons")}
          className="card"
          style={{ textDecoration: "none" }}
        >
          <Card
            image={parkinsonsImage}
            title="Parkinson's Disease"
            description="Early Detection: AI-powered Parkinson's prediction to support timely interventions and better care."
          />
        </div>
      </div>
    </div>
  );
}

export default PredictorsPage;

