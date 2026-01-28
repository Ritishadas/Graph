import { Bar } from "react-chartjs-2";

const BarChart = ({ labels, datasets }) => {
  return (
    <Bar
      data={{ labels, datasets }}
      options={{
        plugins: {
          title: {
            display: true,
            text: "Sales Comparison",
          },
        },
      }}
    />
  );
};

export default BarChart;
