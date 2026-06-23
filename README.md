# RYEZR 🚀

An AI-powered Video Summarization Platform that transforms lengthy educational videos into concise, structured notes using Speech Recognition, OCR, and Natural Language Processing.

## 📌 Overview

RYEZR helps students and professionals save time by automatically extracting important information from video content. It processes uploaded videos, converts speech into text, extracts text from slides/screens using OCR, and generates intelligent summaries.

---

## ✨ Features

- 🎥 Video Upload System
- 🎙️ Speech-to-Text Transcription using Whisper
- 📝 OCR-based Text Extraction from Slides
- 📚 Automatic Summary Generation
- ⏱️ Timestamp-based Content Processing
- 🌐 Modern React Frontend
- ⚡ FastAPI Backend
- 🔐 Firebase Authentication

---

## 🏗️ System Architecture

```text
Video Upload
      │
      ▼
 FFmpeg Audio Extraction
      │
      ▼
 Whisper Transcription
      │
      ├────────► Transcript
      │
      ▼
 OpenCV Frame Extraction
      │
      ▼
 Tesseract OCR
      │
      ├────────► Slide Text
      │
      ▼
 Summary Generation
      │
      ▼
 Structured Notes & Summary
```

---

## 🛠️ Tech Stack

### Frontend
- React.js
- HTML
- CSS
- JavaScript

### Backend
- FastAPI
- Python

### AI & NLP
- Faster-Whisper
- NLP-based Summarization

### Computer Vision
- OpenCV
- Tesseract OCR

### Video Processing
- FFmpeg

### Authentication
- Firebase Authentication

---

## 📂 Project Structure

```text
RYEZR/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── uploads/
│   ├── extracted_frames/
│   └── requirements.txt
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/RYEZR.git
cd RYEZR
```

### Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
```

### Run Backend

```bash
uvicorn main:app --reload
```

Backend will run at:

```text
http://127.0.0.1:8000
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm start
```

Frontend will run at:

```text
http://localhost:3000
```

---

## 🚀 Usage

1. Login/Register using Firebase Authentication.
2. Upload a video file.
3. RYEZR extracts audio and video frames.
4. Whisper converts speech into text.
5. OCR extracts text from presentation slides.
6. AI generates concise notes and summaries.
7. View and download the generated output.

---

## 📸 Future Enhancements

- Multi-language support
- PDF note export
- AI-generated quizzes
- Chapter-wise summaries
- YouTube URL processing
- RAG-based question answering
- Agentic AI study assistant

---

## 🎯 Problem Statement

Students often spend hours watching long lectures and manually taking notes. RYEZR automates this process by extracting key information from both audio and visual content, significantly reducing learning time while improving retention.

---

## 📈 Expected Outcomes

- Faster learning
- Improved note-taking efficiency
- Reduced time spent on lengthy videos
- Better accessibility to educational content
- AI-powered study assistance

---

## 👨‍💻 Author

Developed by Atharv G.

---

## 📄 License

This project is licensed under the MIT License.
