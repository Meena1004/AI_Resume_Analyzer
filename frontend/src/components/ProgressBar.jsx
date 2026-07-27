function ProgressBar({ score }) {
  return (
    <div className="progress-bar">

      <div
        className="progress"
        style={{ width: `${score}%` }}
      ></div>

    </div>
  );
}

export default ProgressBar;