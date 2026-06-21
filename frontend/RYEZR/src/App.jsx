import { useState, useRef } from "react";
import "./App.css";
import Login from "./Login";

function App() {
  const [videoUrl, setVideoUrl] = useState(null);
  const [showRaw, setShowRaw] = useState(false);
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [isDragging, setIsDragging] = useState(false); // New state for drag-and-drop

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  if (!user) {
    return <Login onLogin={() => setUser(true)} />;
  }

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a video file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("http://127.0.0.1:8000/upload-video", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Failed to process the video.");

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleFileClick = () => {
    fileInputRef.current.click();
  };

  // --- Drag and Drop Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      // Basic check to ensure it's a video (optional but good practice)
      if (droppedFile.type.startsWith("video/")) {
        setFile(droppedFile);
        setVideoUrl(URL.createObjectURL(droppedFile));
        setError(null);
      } else {
        setError("Please drop a valid video file.");
      }
    }
  };

  const handleLogout = () => {
    setUser(null);
    setFile(null);
    setResult(null);
  };
  const jumpToTime = (time) => {
  if (videoRef.current) {
    videoRef.current.currentTime = time;
    videoRef.current.play();
  }
};

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <h2>RYEZR</h2>
        </div>
        <nav className="nav-menu">
          <button className="nav-item active"> Dashboard</button>
          <button className="nav-item"> History</button>
          <button className="nav-item"> Settings</button>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
             Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Top Header */}
        <header className="top-header">
          <div>
            <h1>Lecture Analysis Overview</h1>
            <p className="subtitle">Upload and extract insights from your video lectures</p>
          </div>
          <div className="user-profile">
            <div className="avatar">👤</div>
            <span>Admin User</span>
          </div>
        </header>

        {/* Dashboard Widgets */}
        <div className="dashboard-grid">
          
          {/* Upload Widget */}
          <div className="widget upload-widget">
            <div className="widget-header">
              <h3>New Processing Job</h3>
            </div>
            
            <div 
              className={`upload-zone ${isDragging ? "drag-active" : ""}`} 
              onClick={handleFileClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                className="hidden-input"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    const selectedFile = e.target.files[0];
                    setFile(selectedFile);
                    setVideoUrl(URL.createObjectURL(selectedFile));
                    setError(null);
                  }
                }}
                accept="video/*"
              />
              <div className="upload-content">
                <span className="upload-icon">{file ? "📄" : "☁️"}</span>
                <span className="upload-text">
                  {file ? file.name : (isDragging ? "Drop video here!" : "Click or drag your video here")}
                </span>
              </div>
            </div>

            {error && <p className="error-text">⚠️ {error}</p>}

            <button
              onClick={handleUpload}
              disabled={loading || !file}
              className={`action-btn ${loading ? "loading-state" : ""}`}
            >
              {loading ? (
                <div className="button-content">
                  <span className="loader"></span>
                  Processing...
                </div>
              ) : (
                "Process Video"
              )}
            </button>
          </div>

          {/* Results Widgets */}

          {videoUrl && (
  <div className="widget video-widget">
    <div className="widget-header">
      <h3>Lecture Preview</h3>
    </div>

    <video
      ref={videoRef}
      src={videoUrl}
      controls
      className="video-player"
    />
  </div>
)}


          {result && (
  <>
    {/* 🔥 SUMMARY (always visible) */}
    <div className="widget results-widget fade-in summary-widget">
      <div className="widget-header">
        <h3>AI Generated Study Notes</h3>
      </div>
      <div className="widget-body scrollable">
        {result.summary ? (
          <pre className="summary-text">{result.summary}</pre>
        ) : (
          <p className="empty-message">Summary not generated yet.</p>
        )}
      </div>
    </div>
    <div className="widget results-widget fade-in">
  <div className="widget-header">
    <h3>Timestamped Sections</h3>
  </div>

  <div className="widget-body scrollable">
    {result.chapters?.length > 0 ? (
      <ul>
        {result.chapters.map((chapter, index) => (
          <li
  key={index}
  className="chapter-item"
  onClick={() => jumpToTime(chapter.time)}
>
  <strong>
    {Math.floor(chapter.time / 60)}:
    {String(Math.floor(chapter.time % 60)).padStart(2, "0")}
  </strong>
  {" — "}
  {chapter.title}
</li>
        ))}
      </ul>
    ) : (
      <p className="empty-message">No sections generated yet.</p>
    )}
  </div>
</div>





    {/* 🔥 TOGGLE BUTTON */}
    <button
      onClick={() => setShowRaw(!showRaw)}
      className="toggle-btn"
    >
      {showRaw ? "Hide Raw Data" : "Show Raw Data"}
    </button>

    {/* 🔥 RAW DATA (ONLY WHEN TOGGLED) */}
    {showRaw && (
      <>
        <div className="widget results-widget fade-in">
          <div className="widget-header">
            <h3>📝 Transcript</h3>
          </div>
          <div className="widget-body scrollable">
            <p>{result.transcript}</p>
          </div>
        </div>

        <div className="widget results-widget fade-in">
          <div className="widget-header">
            <h3>🔍 Extracted Text (OCR)</h3>
          </div>
          <div className="widget-body scrollable">
            <ul>
              {result.ocr_text?.length > 0 ? (
                result.ocr_text.slice(0, 20).map((text, index) => (
                  <li key={index}>{text}</li>
                ))
              ) : (
                <li className="empty-message">No text detected in this video.</li>
              )}
            </ul>
          </div>
        </div>
      </>
    )}
  </>
)}

        </div>
      </main>
    </div>
  );
}

export default App;