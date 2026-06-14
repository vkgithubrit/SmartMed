import express from 'express';
import multer from 'multer';
import fs from 'fs';
import { heartScraper, lungCancerScraper, parkinsonsScraper } from '../controllers/pdf.controller.js';
import { diabetesScraper } from '../controllers/pdf.controller.js';

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const dir = 'uploads/';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir);
        }
        cb(null, dir);
    },
    filename: (req, file, cb) => {
        cb(null, file.originalname);
    },
});

const upload = multer({ storage });

router.post('/heart-scraper', upload.single('pdfFile'), heartScraper);

// Route for diabetes prediction
router.post('/diabetes-scraper', upload.single('pdfFile'), diabetesScraper);

router.post('/parkinsons-scraper', upload.single('pdfFile'), parkinsonsScraper);

// Lung Cancer Image
router.post(
  "/lung-cancer-scraper",
  upload.single("image"),
  lungCancerScraper
);

export default router;
