import { Line } from "react-chartjs-2";

const LineChart = ({ labels, datasets }) => {
  return (
    <Line
      data={{ labels, datasets }}
      options={{
        plugins: {
          title: {
            display: true,
            text: "Monthly Sales Trend",
          },
        },
        elements: {
          line: { tension: 0.4 },
        },
      }}
    />
  );
};

export default LineChart;
