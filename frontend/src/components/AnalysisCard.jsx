function AnalysisCard({ title, items = [] }) {
  return (
    <div className="analysis-card">
      <h2>{title}</h2>

      {items.length > 0 ? (
        items.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      ) : (
        <p>No data available.</p>
      )}
    </div>
  );
}

export default AnalysisCard;