import { spawn } from "child_process";
import path from "path";
import fs from "fs";

// Function to handle Heart Disease Report scraping
export const heartScraper = (req, res) => {
  const pdfPath = path.join("uploads", req.file.filename);

  const pythonProcess = spawn("python", [
    "../DataScrapingScripts/scrapHeart.py",
    pdfPath,
  ]);

  pythonProcess.stdout.on("data", (data) => {
    try {
      const extractedData = JSON.parse(data.toString());
      res.json(extractedData);
      deleteFile(pdfPath);
    } catch (error) {
      console.error("Error parsing JSON data from Python script:", error);
      if (!res.headersSent) res.status(500).send("Error processing PDF");
      deleteFile(pdfPath);
    }
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
    if (!res.headersSent) res.status(500).send("Error processing PDF");
    deleteFile(pdfPath);
  });

  pythonProcess.on("close", (code) => {
    console.log(`heartScraper process exited with code ${code}`);
    if (code !== 0 && !res.headersSent) {
      res.status(500).send("Error processing PDF");
    }
    deleteFile(pdfPath);
  });
};

// Function to handle Diabetes Report scraping
export const diabetesScraper = (req, res) => {
  const pdfPath = path.join("uploads", req.file.filename);

  const pythonProcess = spawn("python", [
    "../DataScrapingScripts/scrapDiabetes.py",
    pdfPath,
  ]);

  pythonProcess.stdout.on("data", (data) => {
    try {
      const extractedData = JSON.parse(data.toString());
      res.json(extractedData);
      deleteFile(pdfPath);
    } catch (error) {
      console.error("Error parsing JSON data from Python script:", error);
      if (!res.headersSent) res.status(500).send("Error processing PDF");
      deleteFile(pdfPath);
    }
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`stderr: ${data}`);
    if (!res.headersSent) res.status(500).send("Error processing PDF");
    deleteFile(pdfPath);
  });

  pythonProcess.on("close", (code) => {
    console.log(`diabetesScraper process exited with code ${code}`);
    if (code !== 0 && !res.headersSent) {
      res.status(500).send("Error processing PDF");
    }
    deleteFile(pdfPath);
  });
};

// ✅ NEW: Function to handle Parkinson's Report scraping
export const parkinsonsScraper = (req, res) => {
  const pdfPath = path.join("uploads", req.file.filename);

  const pythonProcess = spawn("python", [
    "../DataScrapingScripts/scrapParkinsons.py",
    pdfPath,
  ]);

  pythonProcess.stdout.on("data", (data) => {
    try {
      const extractedData = JSON.parse(data.toString());
      // send extracted features back to frontend
      res.json(extractedData);
      deleteFile(pdfPath);
    } catch (error) {
      console.error("Error parsing JSON data from Parkinson's script:", error);
      if (!res.headersSent) res.status(500).send("Error processing PDF");
      deleteFile(pdfPath);
    }
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`Parkinsons stderr: ${data}`);
    if (!res.headersSent) res.status(500).send("Error processing PDF");
    deleteFile(pdfPath);
  });

  pythonProcess.on("close", (code) => {
    console.log(`parkinsonsScraper process exited with code ${code}`);
    if (code !== 0 && !res.headersSent) {
      res.status(500).send("Error processing PDF");
    }
    deleteFile(pdfPath);
  });
};

// Function to handle Lung Cancer Image Processing
export const lungCancerScraper = (req, res) => {
  const imagePath = path.join("uploads", req.file.filename);

  const pythonProcess = spawn("python", [
    "../DataScrapingScripts/scrapLungCancer.py",
    imagePath,
  ]);

  pythonProcess.stdout.on("data", (data) => {
    try {
      const extractedData = JSON.parse(data.toString());

      res.json(extractedData);

      deleteFile(imagePath);
    } catch (error) {
      console.error("Error parsing JSON data from Lung Cancer script:", error);

      if (!res.headersSent) {
        res.status(500).send("Error processing image");
      }

      deleteFile(imagePath);
    }
  });

  pythonProcess.stderr.on("data", (data) => {
    console.error(`Lung Cancer stderr: ${data}`);

    if (!res.headersSent) {
      res.status(500).send("Error processing image");
    }

    deleteFile(imagePath);
  });

  pythonProcess.on("close", (code) => {
    console.log(`lungCancerScraper process exited with code ${code}`);

    if (code !== 0 && !res.headersSent) {
      res.status(500).send("Error processing image");
    }

    deleteFile(imagePath);
  });
};

function deleteFile(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.error("Error deleting PDF file:", err);
    } else {
      console.log("PDF file deleted successfully");
    }
  });
}
