import { Line, Pie } from "react-chartjs-2";
import { Chart as ChartJS, LineElement, ArcElement, CategoryScale, LinearScale, PointElement } from "chart.js";

ChartJS.register(LineElement, ArcElement, CategoryScale, LinearScale, PointElement);

export default function Charts() {
  const lineData = {
    labels: ["Jan", "Feb", "Mar"],
    datasets: [{ label: "Balance", data: [1000, 2000, 1500] }]
  };

  const pieData = {
    labels: ["Food", "Shopping"],
    datasets: [{ data: [200, 1000] }]
  };

  return (
    <div className="row mb-4">
      <div className="col-md-6 card p-3">
        <Line data={lineData} />
      </div>
      <div className="col-md-6 card p-3">
        <Pie data={pieData} />
      </div>
    </div>
  );
}