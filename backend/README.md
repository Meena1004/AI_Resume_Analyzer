# 🤖 AI Resume Analyzer

## 📌 Project Overview

AI Resume Analyzer is a web application that analyzes a resume using Artificial Intelligence. Users can upload a PDF resume and optionally enter a job description. The application provides an ATS score, identifies strengths, missing skills, suggestions for improvement, and a job match percentage (when a job description is provided).

This project was built using React for the frontend, Flask for the backend, and the Groq API for AI-powered resume analysis.

---

## ✨ Features

- Upload resume in PDF format
- Extract text from PDF resumes
- AI-powered resume analysis using Groq LLM
- ATS Resume Score
- Resume strengths
- Missing skills
- Improvement suggestions
- Job description matching
- Job match percentage
- Download analysis report as PDF
- Simple and responsive user interface

---

## 🛠️ Technologies Used

### Frontend

- React.js
- CSS
- JavaScript
- Vite
- jsPDF

### Backend

- Flask
- Flask-CORS
- PyMuPDF (fitz)
- Python
- Groq API
- python-dotenv

---

## 📂 Project Structure

```
AI_Resume_Analyzer
│
├── backend
│   ├── app.py
│   └── requirements.txt
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── assets
│   │   ├── components
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Meena1004/AI_Resume_Analyzer.git
```

---

### 2. Move into the project folder

```bash
cd AI_Resume_Analyzer
```

---

## 🖥️ Backend Setup

Move into the backend folder.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate the virtual environment.

### Windows

```bash
venv\Scripts\activate
```

Install the required packages.

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder.

```
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

Run the Flask server.

```bash
python app.py
```

Backend runs on

```
http://127.0.0.1:5000
```

---

## 💻 Frontend Setup

Open another terminal.

Move to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Run the React application.

```bash
npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 🚀 How to Use

1. Open the application.
2. Upload a PDF resume.
3. (Optional) Paste a job description.
4. Click **Analyze Resume**.
5. Wait for the AI to analyze the resume.
6. View:
   - ATS Score
   - Resume Strengths
   - Missing Skills
   - Suggestions
   - Job Match Percentage (if job description is provided)
7. Download the analysis report as a PDF.

---

## 📸 Screenshots

### Home Page

_Add screenshot here_

### Resume Analysis

_Add screenshot here_

### ATS Score

_Add screenshot here_

---

## 🔮 Future Improvements

- Support DOCX resumes
- Resume keyword highlighting
- Multiple resume comparison
- Authentication and user accounts
- Resume history
- Dark mode
- Cloud deployment

---

## 👩‍💻 Author

**Meena S**

GitHub: https://github.com/Meena1004

---

## ⭐ If you like this project

If you found this project useful, consider giving it a ⭐ on GitHub.
