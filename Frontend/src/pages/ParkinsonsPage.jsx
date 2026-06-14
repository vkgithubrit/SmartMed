import React, { useState } from "react";
import "../App.css";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { FiUpload, FiFileText } from "react-icons/fi";
import { TailSpin } from "react-loader-spinner";

const ParkinsonsPage = () => {
  // We keep JS-friendly keys for state, but know how they map to PDF labels
  const [formData, setFormData] = useState({
    name: " ",
    email: " ",
    mdvpFoHz: "",
    mdvpFhiHz: "",
    mdvpFloHz: "",
    mdvpJitterPercent: "",
    mdvpJitterAbs: "",
    mdvpRAP: "",
    mdvpPPQ: "",
    jitterDDP: "",
    mdvpShimmer: "",
    mdvpShimmerDb: "",
    shimmerAPQ3: "",
    shimmerAPQ5: "",
    mdvpAPQ: "",
    shimmerDDA: "",
    nhr: "",
    hnr: "",
    rpde: "",
    dfa: "",
    spread1: "",
    spread2: "",
    d2: "",
    ppe: "",
  });

  const [predictionResult, setPredictionResult] = useState("");
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [pdfFile, setPdfFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const API_BASE_PRED = "http://localhost:8080/api/v1/predict";
  const API_BASE_PDF = "http://localhost:8080/api/pdf";

  // Order of features to send to backend
  const featureOrder = [
    "mdvpFoHz",
    "mdvpFhiHz",
    "mdvpFloHz",
    "mdvpJitterPercent",
    "mdvpJitterAbs",
    "mdvpRAP",
    "mdvpPPQ",
    "jitterDDP",
    "mdvpShimmer",
    "mdvpShimmerDb",
    "shimmerAPQ3",
    "shimmerAPQ5",
    "mdvpAPQ",
    "shimmerDDA",
    "nhr",
    "hnr",
    "rpde",
    "dfa",
    "spread1",
    "spread2",
    "d2",
    "ppe",
  ];

  // Mapping from state keys to labels as they appear in the PDF / model
  const labelMap = {
    mdvpFoHz: "MDVP:Fo(Hz)",
    mdvpFhiHz: "MDVP:Fhi(Hz)",
    mdvpFloHz: "MDVP:Flo(Hz)",
    mdvpJitterPercent: "MDVP:Jitter(%)",
    mdvpJitterAbs: "MDVP:Jitter(Abs)",
    mdvpRAP: "MDVP:RAP",
    mdvpPPQ: "MDVP:PPQ",
    jitterDDP: "Jitter:DDP",
    mdvpShimmer: "MDVP:Shimmer",
    mdvpShimmerDb: "MDVP:Shimmer(dB)",
    shimmerAPQ3: "Shimmer:APQ3",
    shimmerAPQ5: "Shimmer:APQ5",
    mdvpAPQ: "MDVP:APQ",
    shimmerDDA: "Shimmer:DDA",
    nhr: "NHR",
    hnr: "HNR",
    rpde: "RPDE",
    dfa: "DFA",
    spread1: "spread1",
    spread2: "spread2",
    d2: "D2",
    ppe: "PPE",
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Upload Parkinson's report PDF and auto-fill fields
  const handleUploadReport = async (e) => {
    setLoading(true);
    setError("");
    const file = e.target.files[0];

    if (file && file.type === "application/pdf") {
      setPdfFile(file);

      const fd = new FormData();
      fd.append("pdfFile", file);

      try {
        const res = await fetch(`${API_BASE_PDF}/parkinsons-scraper`, {
          method: "POST",
          body: fd,
          credentials: "include",
        });

        if (!res.ok) {
          throw new Error("PDF upload request failed.");
        }

        const data = await res.json();
        console.log("Parkinsons scraper data:", data);

        // Map scraper keys (e.g., "MDVP:Fo(Hz)") to our state fields
        setFormData({
          mdvpFoHz: data["MDVP:Fo(Hz)"] ?? "",
          mdvpFhiHz: data["MDVP:Fhi(Hz)"] ?? "",
          mdvpFloHz: data["MDVP:Flo(Hz)"] ?? "",
          mdvpJitterPercent: data["MDVP:Jitter(%)"] ?? "",
          mdvpJitterAbs: data["MDVP:Jitter(Abs)"] ?? "",
          mdvpRAP: data["MDVP:RAP"] ?? "",
          mdvpPPQ: data["MDVP:PPQ"] ?? "",
          jitterDDP: data["Jitter:DDP"] ?? "",
          mdvpShimmer: data["MDVP:Shimmer"] ?? "",
          mdvpShimmerDb: data["MDVP:Shimmer(dB)"] ?? "",
          shimmerAPQ3: data["Shimmer:APQ3"] ?? "",
          shimmerAPQ5: data["Shimmer:APQ5"] ?? "",
          mdvpAPQ: data["MDVP:APQ"] ?? "",
          shimmerDDA: data["Shimmer:DDA"] ?? "",
          nhr: data["NHR"] ?? "",
          hnr: data["HNR"] ?? "",
          rpde: data["RPDE"] ?? "",
          dfa: data["DFA"] ?? "",
          spread1: data["spread1"] ?? "",
          spread2: data["spread2"] ?? "",
          d2: data["D2"] ?? "",
          ppe: data["PPE"] ?? "",
        });
      } catch (err) {
        console.error("PDF upload failed:", err);
        setError("Failed to process PDF. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      setError("Please upload a valid PDF file.");
      setLoading(false);
    }
  };

  // Send features to backend for prediction
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setShowResult(false);

    try {
      const features = featureOrder.map((key) => {
        const raw = formData[key];
        if (raw === "" || raw === null || raw === undefined) return null;
        const num = Number(raw);
        return Number.isFinite(num) ? num : null;
      });

      const response = await fetch(`${API_BASE_PRED}/parkinsons-pred`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ features }),
        credentials: "include",
      });

      if (!response.ok) {
        const text = await response.text().catch(() => null);
        console.error("Prediction error body:", text);
        throw new Error("Prediction request failed.");
      }

      const data = await response.json();
      const result =
        data?.result ?? data?.prediction ?? data?.message ?? JSON.stringify(data);
      setPredictionResult(String(result));
      setShowResult(true);
    } catch (err) {
      console.error("Prediction failed:", err);
      setError("Failed to predict. Please try again.");
      setPredictionResult("");
      setShowResult(false);
    } finally {
      setLoading(false);
    }
  };

  const handleRePredict = () => {
    setShowResult(false);
    setPredictionResult("");
    setFormData({
      mdvpFoHz: "",
      mdvpFhiHz: "",
      mdvpFloHz: "",
      mdvpJitterPercent: "",
      mdvpJitterAbs: "",
      mdvpRAP: "",
      mdvpPPQ: "",
      jitterDDP: "",
      mdvpShimmer: "",
      mdvpShimmerDb: "",
      shimmerAPQ3: "",
      shimmerAPQ5: "",
      mdvpAPQ: "",
      shimmerDDA: "",
      nhr: "",
      hnr: "",
      rpde: "",
      dfa: "",
      spread1: "",
      spread2: "",
      d2: "",
      ppe: "",
    });
    setPdfFile(null);
    setError("");
  };

  // Generate report using existing /Report.pdf template
  const generateDynamicPDF = async () => {
  setLoading(true);

  try {
    const response = await fetch("/Report.pdf");

    if (!response.ok) {
      throw new Error("Report.pdf not found in public folder");
    }

    const existingPdfBytes = await response.arrayBuffer();

    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    const helveticaFont = await pdfDoc.embedFont(
      StandardFonts.Helvetica
    );

    const pages = pdfDoc.getPages();

    if (!pages.length) {
      throw new Error("PDF template has no pages");
    }

    const firstPage = pages[0];

    const { width, height } = firstPage.getSize();

    console.log("PDF Width:", width);
    console.log("PDF Height:", height);

  // const generateDynamicPDF = async () => {
  //   setLoading(true);
  //   try {
  //     const existingPdfBytes = await fetch("/Report.pdf").then((res) =>
  //       res.arrayBuffer()
  //     );

  //     const pdfDoc = await PDFDocument.load(existingPdfBytes);
  //     const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica);

  //     const pages = pdfDoc.getPages();
  //     const firstPage = pages[0];
  //     const { height } = firstPage.getSize();
      // ==========================================
      // PATIENT DETAILS (TOP RIGHT)
      // ==========================================

      firstPage.drawText("PATIENT DETAILS", {
        x: width - 220,
        y: height - 80,
        size: 14,
        font: helveticaFont,
        color: rgb(0, 0.3, 0.7),
      });

      firstPage.drawLine({
        start: { x: width - 220, y: height - 88 },
        end: { x: width - 40, y: height - 88 },
        thickness: 1,
        color: rgb(0, 0.3, 0.7),
      });

      firstPage.drawText(`Name: ${formData.name}`, {
        x: width - 220,
        y: height - 110,
        size: 12,
        font: helveticaFont,
        color: rgb(0, 0, 0),
      });

      firstPage.drawText(`Email: ${formData.email}`, {
        x: width - 220,
        y: height - 130,
        size: 11,
        font: helveticaFont,
        color: rgb(0.2, 0.2, 0.2),
      });

      // ==========================================
      // REPORT DATA
      // ==========================================

      const fields = [
        ...featureOrder.map((key) => ({
          label: labelMap[key],
          value: formData[key],
        })),
        { label: "Prediction:", value: predictionResult },
      ];

      // let yOffset = height - 250;
      // const lineHeight = 20;

      // fields.forEach(({ label, value }) => {
      //   firstPage.drawText(`${label} ${value}`, {
      //     x: 50,
      //     y: yOffset,
      //     size: 12,
      //     font: helveticaFont,
      //     color: rgb(0, 0, 0),
      //   });
      //   yOffset -= lineHeight;
      // });

      let yOffset = height - 230;
      const lineHeight = 20;

      fields.forEach(({ label, value }) => {
        const isPrediction = label === "Prediction Result:";

        firstPage.drawText(`${label} ${value}`, {
          x: 50,
          y: yOffset,
          size: isPrediction ? 14 : 12,
          font: helveticaFont,
          color: isPrediction
            ? rgb(0.8, 0, 0)
            : rgb(0, 0, 0),
        });

        yOffset -= lineHeight;
      });

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Parkinsons_Pred_Result.pdf";
      link.click();

      setError("");
    } catch (error) {
      console.error("Failed to generate PDF:", error.message);
      setError("Failed to generate PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="heart-page-container">
      <h1 className="heart-page-header">PARKINSON'S PREDICTOR</h1>

      <div
        className="loader-overlay"
        style={{ display: loading ? "flex" : "none" }}
      >
        {/* ✅ use TailSpin here */}
        <TailSpin height={90} width={90} color="#FFF" ariaLabel="loading" />
      </div>

      {!showResult ? (
        <form className="heart-page-form" onSubmit={handleSubmit}>
          <div
            className="heart-page-input-container"
            style={{ maxHeight: 420, overflowY: "auto" }}
          >
            {/* Render inputs for all features */}
            {/* ⭐ ADD THESE INPUTS */}

            <input
              className="heart-page-input"
              type="text"
              name="name"
              placeholder="Patient Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              className="heart-page-input"
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            {featureOrder.map((key) => (
              <input
                key={key}
                className="heart-page-input"
                type="text"
                name={key}
                placeholder={labelMap[key]}
                value={formData[key] || ""}
                onChange={handleChange}
              />
            ))}
          </div>

          <div className="heart-page-upload-report-container">
            <p>
              Don't want to type manually? Upload your report and we will do it
              for you
            </p>

            <div
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <label
                htmlFor="upload-report"
                className="heart-page-upload-label"
              >
                <FiUpload className="heart-page-upload-icon" /> Upload Report
                <input
                  id="upload-report"
                  type="file"
                  accept="application/pdf"
                  onChange={handleUploadReport}
                  className="heart-page-upload-input"
                />
              </label>

              <button
                type="button"
                className="heart-page-upload-label heart-page-dummy-report"
                onClick={() => setShowModal(true)}
              >
                <FiFileText className="heart-page-upload-icon" /> Test Reports
              </button>
            </div>

            <button type="submit" className="heart-page-button">
              Predict
            </button>

            {showModal && (
              <div className="heart-page-modal-overlay">
                <div className="heart-page-modal-content">
                  <h3>Select a report to download</h3>
                  <a
                    href="/ReportTemplate/Parkinsons/ParkinsonsDummy.pdf"
                    download
                    className="heart-page-button"
                  >
                    Dummy Report
                  </a>
                  <a
                    href="/ReportTemplate/Parkinsons/Parkinsons_Positive.pdf"
                    download
                    className="heart-page-button"
                  >
                    Positive Report
                  </a>
                  <a
                    href="/ReportTemplate/Parkinsons/Parkinsons_Negative.pdf"
                    download
                    className="heart-page-button"
                  >
                    Not Suffering Report
                  </a>
                  <button
                    className="heart-page-button"
                    style={{ backgroundColor: "red" }}
                    onClick={() => setShowModal(false)}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      ) : (
        <div className="heart-page-result-container">
          <p style={{ fontWeight: "bolder", fontSize: "1.5rem" }}>
            Prediction Result:
          </p>

          {featureOrder.map((key) => (
            <p key={key}>
              {labelMap[key]}: {formData[key]}
            </p>
          ))}

          <p
            className={`prediction-text ${String(predictionResult).includes("not")
                ? "no-heart-disease"
                : "heart-disease"
              }`}
          >
            {predictionResult}
          </p>

          <button className="heart-page-button" onClick={generateDynamicPDF}>
            Download Report
          </button>
          <button className="heart-page-button" onClick={handleRePredict}>
            Re-predict
          </button>
        </div>
      )}

      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default ParkinsonsPage;
