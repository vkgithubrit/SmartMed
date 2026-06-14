import React, { useState } from "react";
import "../App.css";
import { FiUpload, FiFileText } from "react-icons/fi";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { TailSpin } from "react-loader-spinner";

const LungPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
  });

  const [predictionResult, setPredictionResult] = useState("");
  const [error, setError] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageUploaded, setImageUploaded] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUploadImage = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      setImageFile(file);
      setImageUploaded(true);
      setError("");
    } else {
      setError("Please upload a valid image file.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) {
      setError("Please upload an image file.");
      return;
    }

    setLoading(true);

    const sendData = new FormData();

    sendData.append("image", imageFile);
    sendData.append("name", formData.name);
    sendData.append("age", formData.age);
    sendData.append("gender", formData.gender);

    try {
      const token = localStorage.getItem("accessToken");

      const response = await fetch(
        "http://localhost:8080/api/v1/predict/lung-pred",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: sendData,
          credentials: "include",
        }
      );

      if (!response.ok) {
        throw new Error("Prediction request failed");
      }

      const data = await response.json();

      if (data.result) {
        setPredictionResult(data.result);
        setShowResult(true);
        setError("");
      } else {
        throw new Error("Prediction failed");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to predict. Please try again.");
      setShowResult(false);
    } finally {
      setLoading(false);
    }
  };

  const handleRePredict = () => {
    setShowResult(false);
    setPredictionResult("");
    setImageFile(null);
    setImageUploaded(false);

    setFormData({
      name: "",
      age: "",
      gender: "",
    });
  };

  // const generateDynamicPDF = async () => {
  //   try {
  //     const existingPdfBytes = await fetch("/Report.pdf").then((res) =>
  //       res.arrayBuffer()
  //     );

  //     const pdfDoc = await PDFDocument.load(existingPdfBytes);

  //     const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  //     const page = pdfDoc.getPages()[0];

  //     const { height } = page.getSize();

  //     let y = height - 250;

  //     page.drawText(`Name: ${formData.name}`, {
  //       x: 50,
  //       y,
  //       size: 14,
  //       font,
  //       color: rgb(0, 0, 0),
  //     });

  //     y -= 25;

  //     page.drawText(`Age: ${formData.age}`, {
  //       x: 50,
  //       y,
  //       size: 14,
  //       font,
  //       color: rgb(0, 0, 0),
  //     });

  //     y -= 25;

  //     page.drawText(
  //       `Gender: ${formData.gender === "M" ? "Male" : "Female"
  //       }`,
  //       {
  //         x: 50,
  //         y,
  //         size: 14,
  //         font,
  //         color: rgb(0, 0, 0),
  //       }
  //     );

  //     y -= 30;

  //     page.drawText(`Result: ${predictionResult}`, {
  //       x: 50,
  //       y,
  //       size: 16,
  //       font,
  //       color: rgb(0, 0, 0),
  //     });

  //     // CT Scan Image Section
  //     if (imageFile) {
  //       page.drawText("CT Scan Image:", {
  //         x: 50,
  //         y: y - 40,
  //         size: 14,
  //         font,
  //         color: rgb(0, 0, 0),
  //       });

  //       const imageBytes = await imageFile.arrayBuffer();

  //       let embeddedImage;

  //       if (imageFile.type === "image/png") {
  //         embeddedImage = await pdfDoc.embedPng(imageBytes);
  //       } else {
  //         embeddedImage = await pdfDoc.embedJpg(imageBytes);
  //       }

  //       page.drawImage(embeddedImage, {
  //         x: 50,
  //         y: y - 280,
  //         width: 220,
  //         height: 220,
  //       });
  //     }

  //     const pdfBytes = await pdfDoc.save();

  //     const blob = new Blob([pdfBytes], {
  //       type: "application/pdf",
  //     });

  //     const url = URL.createObjectURL(blob);

  //     const link = document.createElement("a");

  //     link.href = url;
  //     link.download = "lung_cancer_report.pdf";

  //     link.click();
  //   } catch (err) {
  //     console.error(err);
  //     setError("Failed to generate PDF.");
  //   }
  // };

  const generateDynamicPDF = async () => {
    try {
      const existingPdfBytes = await fetch("/Report.pdf").then((res) =>
        res.arrayBuffer()
      );

      const pdfDoc = await PDFDocument.load(existingPdfBytes);

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      const page = pdfDoc.getPages()[0];

      const { height } = page.getSize();

      // Report Title
      page.drawText("LUNG CANCER REPORT", {
        x: 250,
        y: height - 100,
        size: 22,
        font,
        color: rgb(0.1, 0.2, 0.5),
      });

      // Patient Details (Right of Logo)
      page.drawText(`Name: ${formData.name.toUpperCase()}`, {
        x: 260,
        y: height - 180,
        size: 16,
        font,
        color: rgb(0, 0, 0),
      });

      page.drawText(`Age: ${formData.age}`, {
        x: 260,
        y: height - 210,
        size: 16,
        font,
        color: rgb(0, 0, 0),
      });

      page.drawText(
        `Gender: ${formData.gender === "M" ? "Male" : "Female"
        }`,
        {
          x: 260,
          y: height - 240,
          size: 16,
          font,
          color: rgb(0, 0, 0),
        }
      );

      // Divider
      page.drawLine({
        start: { x: 50, y: height - 280 },
        end: { x: 550, y: height - 280 },
        thickness: 1,
        color: rgb(0.7, 0.7, 0.7),
      });

      // Prediction Heading
      page.drawText("Prediction Result", {
        x: 50,
        y: height - 330,
        size: 18,
        font,
        color: rgb(0.1, 0.4, 0.8),
      });

      // Prediction Result
      page.drawText(predictionResult, {
        x: 50,
        y: height - 360,
        size: 16,
        font,
        color: predictionResult
          .toLowerCase()
          .includes("not suffering")
          ? rgb(0, 0.6, 0)
          : rgb(0.8, 0, 0),
      });

      // CT Scan Image
      if (imageFile) {
        const imageBytes = await imageFile.arrayBuffer();

        let embeddedImage;

        if (imageFile.type === "image/png") {
          embeddedImage = await pdfDoc.embedPng(imageBytes);
        } else {
          embeddedImage = await pdfDoc.embedJpg(imageBytes);
        }

        // page.drawText("CT Scan Image", {
        //   x: 320,
        //   y: height - 330,
        //   size: 16,
        //   font,
        //   color: rgb(0.1, 0.4, 0.8),
        // });

        // page.drawImage(embeddedImage, {
        //   x: 170,
        //   y: height - 620,
        //   width: 220,
        //   height: 220,
        // });
        const { width, height } = page.getSize();

        const imageWidth = 260;
        const imageHeight = 260;

        page.drawText("CT Scan Image", {
          x: width / 2 - 60,
          y: height - 380,
          size: 16,
          font,
          color: rgb(0.1, 0.4, 0.8),
        });
        page.drawRectangle({
          x: 165,
          y: height - 655,
          width: 280,
          height: 270,
          borderWidth: 1,
          borderColor: rgb(0.7, 0.7, 0.7),
        });

        page.drawImage(embeddedImage, {
          x: (width - imageWidth) / 2,
          y: height - 650,
          width: imageWidth,
          height: imageHeight,
        });
      }

      // Footer
      page.drawText(
        "Generated by SmartMed AI Diagnostic System",
        {
          x: 170,
          y: 40,
          size: 10,
          font,
          color: rgb(0.5, 0.5, 0.5),
        }
      );

      // Save PDF
      const pdfBytes = await pdfDoc.save();

      const blob = new Blob([pdfBytes], {
        type: "application/pdf",
      });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = url;
      link.download = "lung_cancer_report.pdf";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      setError("Failed to generate PDF.");
    }
  };

  return (
    <div className="lung-page-container">
      <h1 className="lung-page-header">
        LUNG CANCER PREDICTOR
      </h1>

      {loading && (
        <div className="loader-overlay">
          <TailSpin
            height={70}
            width={70}
            color="#fff"
            ariaLabel="loading"
          />
        </div>
      )}

      {!showResult ? (
        <form
          className="lung-page-form"
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            className="lung-page-input"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            className="lung-page-input"
            value={formData.age}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            className="lung-page-input"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select Gender</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
          </select>

          <label
            htmlFor="upload-image"
            className="lung-page-upload-label"
          >
            <FiUpload />
            Upload CT Scan Image

            {imageUploaded && (
              <span
                style={{
                  color: "green",
                  marginLeft: "10px",
                }}
              >
                ✔ Uploaded
              </span>
            )}

            <input
              id="upload-image"
              type="file"
              accept="image/*"
              onChange={handleUploadImage}
              hidden
            />
          </label>

          <button
            type="button"
            className="lung-page-button"
            onClick={() => setShowModal(true)}
          >
            <FiFileText />
            Test Images
          </button>

          <button
            type="submit"
            className="lung-page-button"
          >
            Predict
          </button>

          {showModal && (
            <div className="lung-page-modal-overlay">
              <div className="lung-page-modal-content">
                <h3>Download Test Images</h3>

                <a
                  href="/ReportTemplate/Lung/Lung_Cancerous.zip"
                  download
                  className="lung-page-button"
                >
                  Cancerous
                </a>

                <a
                  href="/ReportTemplate/Lung/Lung_NonCancerous.zip"
                  download
                  className="lung-page-button"
                >
                  Non-Cancerous
                </a>

                <button
                  className="lung-page-button"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </form>
      ) : (
        <div className="lung-page-result-container">
          <h2>Prediction Result</h2>

          <p>Name: {formData.name}</p>
          <p>Age: {formData.age}</p>
          <p>
            Gender:
            {formData.gender === "M"
              ? " Male"
              : " Female"}
          </p>

          <p
            className={`prediction-text ${predictionResult
              .toLowerCase()
              .includes("not suffering")
              ? "no-lung-disease"
              : "lung-disease"
              }`}
          >
            {predictionResult}
          </p>

          <button
            className="lung-page-button"
            onClick={handleRePredict}
          >
            Re-Predict
          </button>

          <button
            className="lung-page-button"
            onClick={generateDynamicPDF}
          >
            Download Report
          </button>
        </div>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}
    </div>
  );
};

export default LungPage;


