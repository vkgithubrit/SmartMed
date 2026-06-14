# SmartMed 🏥

SmartMed is an AI-powered healthcare prediction platform that helps users analyze medical data and detect diseases using Machine Learning and Deep Learning models.

## Features

- ❤️ Heart Disease Prediction
- 🩸 Diabetes Prediction
- 🫁 Lung Cancer Detection using CT Scan Images
- 🎗️ Breast Cancer Prediction
- 🧠 Parkinson's Disease Prediction
- 📄 PDF Report Generation
- 🔐 JWT Authentication
- ☁️ Full Stack MERN Application

## Tech Stack

### Frontend
- React.js
- Vite
- CSS
- PDF-lib

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- Multer

### Machine Learning
- Python
- Scikit-Learn
- TensorFlow / Keras
- NumPy
- Pandas

## Project Structure

## 📁 Project Structure

```bash
SmartMed/
│
├── Backend/
│   ├── controllers/
│   │   ├── pdf.controller.js
│   │   ├── pred.controller.js
│   │   └── user.controller.js
│   │
│   ├── DataScrapingScripts/
│   │   ├── scrapDiabetes.py
│   │   ├── scrapHeart.py
│   │   ├── scrapLungCancer.py
│   │   └── scrapParkinsons.py
│   │
│   ├── db/
│   │   └── index.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   └── multer.middleware.js
│   │
│   ├── ML/
│   │   ├── Breast Cancer Prediction/
│   │   ├── Diabetes Prediction/
│   │   ├── Heart Disease Prediction/
│   │   ├── Lung Cancer Prediction/
│   │   └── Parkinsons Disease Prediction/
│   │
│   ├── models/
│   │   └── user.model.js
│   │
│   ├── routes/
│   │   ├── pdf.routes.js
│   │   ├── prediction.routes.js
│   │   ├── upload.routes.js
│   │   └── user.routes.js
│   │
│   ├── uploads/
│   │   └── uploads.txt
│   │
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── asyncHandler.js
│   │   ├── cloudinary.js
│   │   └── uploadToCloudinary.js
│   │
│   ├── .env
│   ├── app.js
│   ├── constants.js
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── Frontend/
│   ├── public/
│   │   ├── Report.pdf
│   │   └── ReportTemplate/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   ├── AboutImg/
│   │   │   ├── breast.png
│   │   │   ├── diabetes.png
│   │   │   ├── heart.png
│   │   │   ├── homepage.png
│   │   │   ├── lung.png
│   │   │   ├── parkinsons.png
│   │   │   ├── PredictX_main_logo.jpg
│   │   │   ├── SignupVector.png
│   │   │   └── TransBg.png
│   │   │
│   │   ├── components/
│   │   │   ├── Card.jsx
│   │   │   ├── Hero.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── context/
│   │   │   └── UserContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AboutPage.jsx
│   │   │   ├── BreastPage.jsx
│   │   │   ├── DiabetesPage.jsx
│   │   │   ├── FooterPage.jsx
│   │   │   ├── HeartPage.jsx
│   │   │   ├── HomePage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── LungPage.jsx
│   │   │   ├── ParkinsonsPage.jsx
│   │   │   ├── PredictorsPage.jsx
│   │   │   └── SignupPage.jsx
│   │   │
│   │   ├── App.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
├── README.md
└── LICENSE
```


## Installation

### Clone Repository

```bash
git clone https://github.com/vkgithubri/SmartMed.git
```

### Frontend Setup

```bash
cd Frontend
npm install
npm run dev
```

### Backend Setup

```bash
cd Backend
npm install
npm run dev
```

### Python Environment

```bash
python -m venv .venv
.venv\Scripts\activate

pip install tensorflow scikit-learn numpy pandas joblib pillow pymupdf
```

## Screenshots

- Heart Disease Prediction
- Diabetes Prediction
- Lung Cancer Prediction
- Breast Cancer Prediction
- Parkinson's Prediction

## Future Enhancements

- Doctor Recommendation System
- Medical Chatbot
- Cloud Deployment
- Multi-language Support
- Electronic Health Records Integration

## Author

**Vivek Kumar**

B.Tech Computer Science & Engineering
