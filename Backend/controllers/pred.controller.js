import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

import { spawn } from "child_process";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

import path from "path";
import fs from "fs";

// Set up multer for file uploads

// Get the directory path of the current ES module file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//------------------------------------

import multer from "multer";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage: storage });

export { upload };

// Define the relative path to the heartpredict.py script
const heartPath = resolve(
  __dirname,
  "../ML/Heart Disease Prediction/heartpredict.py"
);

// Define the relative path to the diabetespredict.py script
const diabetesPath = resolve(
  __dirname,
  "../ML/Diabetes Prediction/diabetespredict.py"
);
const parkinsonsPath = resolve(
  __dirname,
  "../ML/Parkinsons Disease Prediction/parkinsonspredict.py"
);

const heartpred = asyncHandler(async (req, res) => {
  try {
    const { p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13 } = req.body;

    // Condition check for p2: If male (assuming 1 for male and 0 for female)
    const transformedP2 = isNaN(p2)
      ? p2.toLowerCase() === "male"
        ? 1
        : 0
      : p2;

    // Condition check for p6: If yes (assuming 1 for yes and 0 for no)
    const transformedP6 = isNaN(p6) ? (p6.toLowerCase() === "yes" ? 1 : 0) : p6;

    const python = spawn("python", [
      heartPath,
      p1,
      transformedP2.toString(),
      p3,
      p4,
      p5,
      transformedP6.toString(),
      p7,
      p8,
      p9,
      p10,
      p11,
      p12,
      p13,
    ]);

    let predictionVal = "";

    python.stdout.on("data", (data) => {
      console.log("python stdout: ", data.toString());
      predictionVal = data.toString().trim();
    });

    python.stderr.on("data", (data) => {
      console.error("python stderr: ", data.toString());
    });

    python.on("close", (code) => {
      if (code !== 0) {
        console.error(`Python script exited with code ${code}`);
        res.status(500).json({ message: "Python script error" });
      } else {
        console.log("predictionVal: ", predictionVal);
        console.log(typeof predictionVal);
        if (predictionVal === "1") {
          res.json({
            prediction: predictionVal.trim(),
            result: "The person is suffering from Heart Disease",
          });
        } else if (predictionVal === "0") {
          res.json({
            prediction: predictionVal.trim(),
            result: "The person is not suffering from Heart Disease",
          });
        }
      }
    });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Failed to predict" });
  }
});

const diabetespred = asyncHandler(async (req, res) => {
  try {
    const {
      pregnancies,
      glucose,
      bloodPressure,
      skinThickness,
      insulin,
      bmi,
      diabetesPedigreeFunction,
      age,
    } = req.body;

    const inputData = [
      pregnancies,
      glucose,
      bloodPressure,
      skinThickness,
      insulin,
      bmi,
      diabetesPedigreeFunction,
      age,
    ];

    if (!inputData.every((value) => typeof value !== "undefined")) {
      throw new ApiError(400, "All inputData fields must be provided");
    }

    const pythonProcess = spawn("python", [diabetesPath, ...inputData]);

    let predictionVal = "";

    pythonProcess.stdout.on("data", (data) => {
      console.log("python stdout: ", data.toString());
      predictionVal = data.toString().trim();
    });

    pythonProcess.stderr.on("data", (data) => {
      console.error(`stderr: ${data.toString()}`);
    });

    pythonProcess.on("close", (code) => {
      if (code !== 0) {
        console.error(`Python script exited with code ${code}`);
        res.status(500).json({ message: "Python script error" });
      } else {
        console.log("predictionVal: ", predictionVal);
        console.log(typeof predictionVal);
        if (predictionVal === "1") {
          res.json({
            prediction: predictionVal.trim(),
            result: "The person is suffering from Diabetes",
          });
        } else if (predictionVal === "0") {
          res.json({
            prediction: predictionVal.trim(),
            result: "The person is not suffering from Diabetes",
          });
        }
      }
    });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Failed to predict" });
  }
});

// const lungpred = asyncHandler(async (req, res) => {
//   try {
//     if (!req.file) {
//       console.error("Multer did not process the file");
//       throw new ApiError(400, "No image file uploaded");
//     }

//     const filePath = path.resolve(
//       __dirname,
//       "..",
//       "uploads",
//       req.file.filename
//     );
//     console.log("Resolved file path:", filePath);

//     if (!fs.existsSync(filePath)) {
//       throw new ApiError(404, "Uploaded file not found");
//     }

//     const pythonProcess = spawn("python", [
//       path.resolve(__dirname, "../ML/Lung Cancer Prediction/predict.py"),
//       filePath,
//     ]);

//     let predictionData = "";
//     let errorOccurred = false;

//     pythonProcess.stdout.on("data", (data) => {
//       predictionData += data.toString();
//     });

//     pythonProcess.stderr.on("data", (data) => {
//       console.error(`Error from Python script: ${data}`);
//       errorOccurred = true;
//       res.status(500).json({ error: "Prediction error" });
//     });

//     pythonProcess.on("close", (code) => {
//       if (code === 0 && !errorOccurred) {
//         predictionData = predictionData.trim();
//         if (predictionData === "cancerous") {
//           res
//             .status(200)
//             .json({ prediction: "Person is suffering from Lung Cancer" });
//         } else if (predictionData === "non-cancerous") {
//           res
//             .status(200)
//             .json({ prediction: "Person is not suffering from Lung Cancer" });
//         } else {
//           res.status(500).json({ error: "Unexpected prediction result" });
//         }
//       } else if (!errorOccurred) {
//         res.status(500).json({ error: "Prediction error" });
//       }

//       // Always delete the file after the prediction process
//       fs.unlink(filePath, (err) => {
//         if (err) {
//           console.error("Error deleting file:", err);
//         }
//       });
//     });
//   } catch (error) {
//     console.error("Error in lungpred controller:", error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });



const breastpred = asyncHandler(async (req, res) => {
  if (!req.file) {
    console.error("Multer did not process the file");
    throw new ApiError(400, "No image file uploaded");
  }

  const filePath = path.resolve(__dirname, "..", "uploads", req.file.filename);
  console.log("Resolved file path:", filePath);

  if (!fs.existsSync(filePath)) {
    throw new ApiError(404, "Uploaded file not found");
  }

  const pythonProcess = spawn("python", [
    path.resolve(
      __dirname,
      "../ML/Breast Cancer Prediction/breast_cancer_prediction.py"
    ),
    filePath,
  ]);

  let predictionData = "";
  let errorOccurred = false;

  pythonProcess.stdout.on("data", (data) => {
    predictionData += data.toString();
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`Error: ${data}`);
    errorOccurred = true;
    res.status(500).json({ error: "Prediction error" });
  });

  pythonProcess.on("close", (code) => {
    if (code === 0 && !errorOccurred) {
      res.status(200).json({ prediction: predictionData.trim() });
    } else if (!errorOccurred) {
      res.status(500).json({ error: "Prediction error" });
    }

    // Always delete the file after the prediction process
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("Error deleting file:", err);
      }
    });
  });
});

const parkinsonsPred = asyncHandler(async (req, res) => {
  try {
    const { features } = req.body;

    // Expect features to be an array of numeric values
    if (!Array.isArray(features) || features.length === 0) {
      throw new ApiError(400, "Request body must include 'features' array");
    }

    // Convert to strings for Python CLI
    const args = features.map((v) =>
      v === null || typeof v === "undefined" ? "0" : String(v)
    );

    const pythonProcess = spawn("python", [parkinsonsPath, ...args]);

    let predictionVal = "";

    pythonProcess.stdout.on("data", (data) => {
      console.log("parkinsons python stdout:", data.toString());
      predictionVal += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      console.error("parkinsons python stderr:", data.toString());
    });

    pythonProcess.on("close", (code) => {
      if (code !== 0) {
        console.error(`Parkinsons python script exited with code ${code}`);
        return res
          .status(500)
          .json({ message: "Python script error (parkinsons)" });
      }

      predictionVal = predictionVal.trim();
      console.log("parkinsons predictionVal:", predictionVal);

      if (predictionVal === "1") {
        return res.json({
          prediction: predictionVal,
          result: "The person is suffering from Parkinson's Disease",
        });
      } else if (predictionVal === "0") {
        return res.json({
          prediction: predictionVal,
          result: "The person is not suffering from Parkinson's Disease",
        });
      } else {
        // unexpected output
        return res.status(500).json({
          message: "Unexpected prediction result from Python script",
          raw: predictionVal,
        });
      }
    });
  } catch (error) {
    console.error("Error in parkinsonsPred:", error);
    res.status(500).json({ message: "Failed to predict Parkinson's Disease" });
  }
});

const lungpred = asyncHandler(async (req, res) => {
  try {
    if (!req.file) {
      throw new ApiError(400, "No image file uploaded");
    }

    const filePath = path.resolve(
      __dirname,
      "..",
      "uploads",
      req.file.filename
    );

    if (!fs.existsSync(filePath)) {
      throw new ApiError(404, "Uploaded image not found");
    }

    const lungPredictPath = path.resolve(
      __dirname,
      "../ML/Lung Cancer Prediction/lungpredict.py"
    );

    const pythonProcess = spawn("python", [
      lungPredictPath,
      filePath,
    ]);

    // let predictionData = "";

    // pythonProcess.stdout.on("data", (data) => {
    //   predictionData += data.toString();
    // });

    // // pythonProcess.stderr.on("data", (data) => {
    // //   console.error("Lung Cancer stderr:", data.toString());
    // // });
    // let errorData = "";

    // pythonProcess.stderr.on("data", (data) => {
    //   errorData += data.toString();
    // });

    // pythonProcess.on("close", (code) => {
    //   // if (code !== 0) {
    //   //   return res.status(500).json({
    //   //     success: false,
    //   //     error: errorData,
    //   //   });
    //   // }

    //   // return res.status(200).json({
    //   //   success: true,
    //   //   prediction: predictionData.trim(),
    //   //   result: predictionData.trim(),
    //   // });
    //   if (code !== 0) {
    //     return res.status(500).json({
    //       error: "Lung Cancer prediction failed",
    //     });
    //   }

    //   res.status(200).json({
    //     prediction: predictionData
    //   });
    // });

    // pythonProcess.on("close", (code) => {
    //   fs.unlink(filePath, (err) => {
    //     if (err) console.error("Error deleting image:", err);
    //   });

    //   if (code !== 0) {
    //     return res.status(500).json({
    //       error: "Lung Cancer prediction failed",
    //     });
    //   }

    //   // predictionData = predictionData.trim();
    //   predictionData = predictionData
    //     .trim()
    //     .split("\n")
    //     .pop()
    //     .trim();

    //   let resultMessage = "";

    //   switch (predictionData) {
    //     case "normal":
    //       resultMessage = "The person is not suffering from Lung Cancer";
    //       break;

    //     case "adenocarcinoma":
    //       resultMessage =
    //         "The person is suffering from Adenocarcinoma Lung Cancer";
    //       break;

    //     case "large.cell.carcinoma":
    //       resultMessage =
    //         "The person is suffering from Large Cell Carcinoma";
    //       break;

    //     case "squamous.cell.carcinoma":
    //       resultMessage =
    //         "The person is suffering from Squamous Cell Carcinoma";
    //       break;

    //     default:
    //       resultMessage = predictionData;
    //   }

    //   return res.status(200).json({
    //     prediction: predictionData,
    //     result: resultMessage,
    //   });
    // });
    let predictionData = "";
    let errorData = "";

    pythonProcess.stdout.on("data", (data) => {
      predictionData += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorData += data.toString();
    });

    pythonProcess.on("close", (code) => {

      fs.unlink(filePath, (err) => {
        if (err) console.error(err);
      });

      if (code !== 0) {
        return res.status(500).json({
          success: false,
          error: errorData || "Prediction failed",
        });
      }

      predictionData = predictionData
        .trim()
        .split("\n")
        .pop()
        .trim();

      let resultMessage = "";

      switch (predictionData) {
        case "normal":
          resultMessage =
            "The person is not suffering from Lung Cancer";
          break;

        case "adenocarcinoma":
          resultMessage =
            "The person is suffering from Adenocarcinoma Lung Cancer";
          break;

        case "large.cell.carcinoma":
          resultMessage =
            "The person is suffering from Large Cell Carcinoma";
          break;

        case "squamous.cell.carcinoma":
          resultMessage =
            "The person is suffering from Squamous Cell Carcinoma";
          break;

        default:
          resultMessage = predictionData;
      }

      return res.status(200).json({
        prediction: predictionData,
        result: resultMessage,
      });
    });
  } catch (error) {
    console.error("Lung Prediction Error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
});


export { heartpred, diabetespred, lungpred, breastpred, parkinsonsPred };
