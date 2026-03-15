'use client';

import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Legend, Tooltip);

export function AnalyticsChart() {
  return (
    <div className="card">
      <h3 className="mb-4 text-lg font-semibold">Submission analytics</h3>
      <Bar
        data={{
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
          datasets: [
            {
              label: 'Submissions',
              data: [12, 19, 9, 23, 17],
              backgroundColor: '#06b6d4',
            },
          ],
        }}
        options={{
          responsive: true,
          plugins: {
            legend: { display: false },
          },
        }}
      />
    </div>
  );
}
