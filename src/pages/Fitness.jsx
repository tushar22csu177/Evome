// src/pages/Fitness.jsx
import { Card, CardHeader, CardContent, Grid } from "@mui/material";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

// Register Chart.js components once
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

// Static demo data
const LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STEPS = [6120, 7420, 5810, 9100, 10420, 12310, 8420];
const SLEEP = [6.2, 7.1, 7.5, 6.8, 7.9, 8.2, 7.2];

export default function Fitness() {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={7}>
        <Card>
          <CardHeader title="Steps (last 7 days)" />
          <CardContent>
            <Bar
              data={{
                labels: LABELS,
                datasets: [
                  {
                    label: "Steps",
                    data: STEPS,
                    backgroundColor: "rgba(108, 92, 231, 0.6)"
                  }
                ]
              }}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true } }
              }}
            />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={5}>
        <Card>
          <CardHeader title="Sleep hours" />
          <CardContent>
            <Line
              data={{
                labels: LABELS,
                datasets: [
                  {
                    label: "Sleep",
                    data: SLEEP,
                    borderColor: "#00E5FF",
                    backgroundColor: "rgba(0, 229, 255, 0.2)",
                    fill: true
                  }
                ]
              }}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                elements: { line: { tension: 0.3 } }
              }}
            />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}
