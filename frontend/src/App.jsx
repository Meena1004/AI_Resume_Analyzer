import { useState } from "react";
import { jsPDF } from "jspdf";

import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import UploadBox from "./components/UploadBox";
import Loader from "./components/Loader";
import ScoreCard from "./components/ScoreCard";
import AnalysisCard from "./components/AnalysisCard";

function App() {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const handleUpload = async () => {

    if (!file) {
      alert("Please select a resume.");
      return;
    }

    setLoading(true);
    setAnalysis(null);

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("job_description", jobDescription);
    if (jobDescription.trim() !== "") {
  formData.append("job_description", jobDescription);
}
    try {

      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setAnalysis(data.analysis);

    } catch (error) {

      alert(error.message);

    }

    setLoading(false);

  };

  const downloadReport = () => {

    if (!analysis) return;

    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(20);
    doc.text("AI Resume Analysis Report", 20, y);

    y += 20;

    doc.setFontSize(15);
    doc.text(`ATS Score : ${analysis.score}/100`,20,y);

    y += 20;

    doc.text("Strengths",20,y);

    y += 10;

    analysis.strengths.forEach(item=>{
      const lines=doc.splitTextToSize("• "+item,170);
      doc.text(lines,25,y);
      y+=lines.length*8;
    });

    y+=10;

    doc.text("Missing Skills",20,y);

    y+=10;

    analysis.missing_skills.forEach(item=>{
      const lines=doc.splitTextToSize("• "+item,170);
      doc.text(lines,25,y);
      y+=lines.length*8;
    });

    y+=10;

    doc.text("Suggestions",20,y);

    y+=10;

    analysis.suggestions.forEach(item=>{
      const lines = doc.splitTextToSize(item, 170);
      doc.text(lines,25,y);
      y+=lines.length*8;
    });

    doc.save("Resume_Analysis_Report.pdf");

  };

  return (

    <div className="container">

      <Header/>

      <UploadBox
      file={file}
      setFile={setFile}
      handleUpload={handleUpload}
      loading={loading}
      />
      <textarea
        rows="8"
        placeholder="Paste Job Description Here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        className="job-description"
      />

      {loading && <Loader/>}

      {analysis && (

        <>

        <ScoreCard score={analysis.score}/>
        {analysis.job_match !== undefined && (
      <div className="match-card">
        <h2>Job Match</h2>
        <h1>{analysis.job_match}%</h1>
      </div>
    )}
        <AnalysisCard
        title="✅ Strengths"
        items={analysis.strengths}
        />

        <AnalysisCard
        title="❌ Missing Skills"
        items={analysis.missing_skills}
        />

        <AnalysisCard
        title="💡 Suggestions"
        items={analysis.suggestions}
        />
        <AnalysisCard
        title="✅ Matching Skills"
        items={analysis.matching_skills}
        />

        <button
        onClick={downloadReport}
        className="download-btn"
        >
        📄 Download PDF Report
        </button>

        </>

      )}

      <Footer/>

    </div>

  );

}

export default App;