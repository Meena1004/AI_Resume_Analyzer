function UploadBox({
  file,
  setFile,
  handleUpload,
  loading,
}) {
  return (
    <div className="upload-box">

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      {file && (
        <p className="filename">
          📄 {file.name}
        </p>
      )}

      <button
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

    </div>
  );
}

export default UploadBox;