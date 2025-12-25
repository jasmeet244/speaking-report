import ScoreSummary from "./Components/ScoreSummary";
import SkillChart from "./Components/SkillChart";
import Feedback from "./Components/Feedback";
import reportData from "./data/reportData";

function App() {
  return (
    <div className="page">
      <div className="content-wrapper">

        {/* Header */}
        <div className="header">
          <h1>Student Speaking Assessment Report</h1>
        </div>

        {/* Score + Chart side by side */}
        <div className="dashboard-row">
          <div className="dashboard-col">
            <ScoreSummary
              studentName={reportData.studentName}
              overallScore={reportData.overallScore}
              skills={reportData.skills}
            />
          </div>

          <div className="dashboard-col">
            <SkillChart skills={reportData.skills} />
          </div>
        </div>

        {/* Feedback */}
        <Feedback overallScore={reportData.overallScore} />

      </div>
    </div>
  );
}

export default App;
