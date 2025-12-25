function ScoreSummary({ studentName, overallScore, skills }) {
  return (
    <div className="card">
      <h2>{studentName}</h2>

      {/* Score display */}
      <div className="score-box">
        <span className="score-value">{overallScore}</span>
        <span className="score-total">/ 9</span>
      </div>

      {/* 👇 ADD THIS LINE HERE */}
      <div className="score-label">Overall Score</div>

      {/* Skill list */}
      <ul>
        <li>Pronunciation: {skills.pronunciation}</li>
        <li>Fluency: {skills.fluency}</li>
        <li>Vocabulary: {skills.vocabulary}</li>
        <li>Grammar: {skills.grammar}</li>
      </ul>
    </div>
  );
}

export default ScoreSummary;
