import ProgressBar from "./ProgressBar";

function ScoreCard({ score }) {

  let message = "";

  if (score >= 85) {
    message = "Excellent Resume ⭐";
  }
  else if (score >= 70) {
    message = "Good Resume 👍";
  }
  else if (score >= 50) {
    message = "Average Resume";
  }
  else {
    message = "Needs Improvement";
  }

  return (
    <div className="score-card">

      <h2>ATS Score</h2>

      <h1>{score}/100</h1>

      <ProgressBar score={score} />

      <p>{message}</p>

    </div>
  );
}

export default ScoreCard;