import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function SkillChart({ skills }) {
  const data = {
    labels: ["Pronunciation", "Fluency", "Vocabulary", "Grammar"],
    datasets: [
      {
        label: "Score (out of 9)",
        data: [
          skills.pronunciation,
          skills.fluency,
          skills.vocabulary,
          skills.grammar
        ],
        backgroundColor: [
          "#6366F1",
          "#22C55E",
          "#F59E0B",
          "#EF4444"
        ]
      }
    ]
  };

  const options = {
    scales: {
      y: {
        min: 0,
        max: 9,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <div className="card">
      <h3>Skill-wise Scores</h3>
      <Bar data={data} options={options} />
    </div>
  );
}

export default SkillChart;
