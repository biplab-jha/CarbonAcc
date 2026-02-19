<<<<<<< HEAD
import { useTheme } from "@mui/material/styles";
import { ResponsiveLine } from "@nivo/line";

const OverviewChart = ({ isDashboard = false }) => {
  const theme = useTheme();

  const carbonData = [
    { x: "Mar", y: 210 },
    { x: "Apr", y: 180 },
    { x: "May", y: 240 },
    { x: "Jun", y: 200 },
    { x: "Jul", y: 265 },
    { x: "Aug", y: 230 },
    { x: "Sep", y: 190 },
    { x: "Oct", y: 220 },
    { x: "Nov", y: 170 },
    { x: "Dec", y: 205 },
    { x: "Jan", y: 195 },
    { x: "Feb", y: 215 },
  ];

  return (
    <ResponsiveLine
      data={[{ id: "carbonFootprint", data: carbonData }]}
      theme={{
        axis: {
          domain: { line: { stroke: theme.palette.secondary[200] } },
          legend: { text: { fill: theme.palette.secondary[200] } },
          ticks: {
            line: { stroke: theme.palette.secondary[200], strokeWidth: 1 },
            text: { fill: theme.palette.secondary[200] },
          },
        },
        tooltip: {
          container: { color: theme.palette.primary.main },
        },
      }}
      margin={{ top: 20, right: 50, bottom: 50, left: 70 }}
      xScale={{ type: "point" }}
      yScale={{ type: "linear", min: "auto", max: "auto" }}
      curve="catmullRom"
      enableArea={isDashboard}
      areaOpacity={0.15}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        legend: "Month",
        legendOffset: 36,
        legendPosition: "middle",
      }}
      axisLeft={{
        tickValues: 5,
        tickSize: 5,
        tickPadding: 5,
        legend: "KGs CO₂ released",
        legendOffset: -60,
        legendPosition: "middle",
      }}
      pointSize={6}
      pointBorderWidth={2}
      pointBorderColor={{ from: "serieColor" }}
      useMesh={true}
      animate={true}
      motionConfig="gentle"
    />
  );
=======
import { useMemo } from "react";
import { useTheme } from "@mui/material/styles";
import { ResponsiveLine } from "@nivo/line";
import { useGetTwelveMonthCarbonQuery } from "state/api";

const OverviewChart = ({ isDashboard = false }) => {
	const theme = useTheme();
	const { data: carbonStats, isLoading } = useGetTwelveMonthCarbonQuery();

	const carbonData = useMemo(() => {
		if (!carbonStats) return [];

		return Object.entries(carbonStats.monthlyCarbonFootprints)
			.map(([date, value]) => ({
				x: date, // Assuming date format is "yyyy-mm"
				y: value,
			}))
			.reverse(); // Reverse the order of the data array
	}, [carbonStats]);

	if (!carbonStats || isLoading) return "Loading...";

	return (
		<ResponsiveLine
			data={[{ id: "carbonFootprint", data: carbonData }]}
			theme={{
				axis: {
					domain: {
						line: {
							stroke: theme.palette.secondary[200],
						},
					},
					legend: {
						text: {
							fill: theme.palette.secondary[200],
						},
					},
					ticks: {
						line: {
							stroke: theme.palette.secondary[200],
							strokeWidth: 1,
						},
						text: {
							fill: theme.palette.secondary[200],
						},
					},
				},
				legends: {
					text: {
						fill: theme.palette.secondary[200],
					},
				},
				tooltip: {
					container: {
						color: theme.palette.primary.main,
					},
				},
			}}
			margin={{ top: 20, right: 50, bottom: 50, left: 70 }}
			xScale={{ type: "point" }}
			yScale={{
				type: "linear",
				min: "auto",
				max: "auto",
				stacked: false,
				reverse: false,
			}}
			yFormat=" >-.2f"
			curve="catmullRom"
			enableArea={isDashboard}
			axisTop={null}
			axisRight={null}
			axisBottom={{
				orient: "bottom",
				tickSize: 5,
				tickPadding: 5,
				tickRotation: 0,
				legend: "Month",
				legendOffset: 36,
				legendPosition: "middle",
			}}
			axisLeft={{
				orient: "left",
				tickValues: 5,
				tickSize: 5,
				tickPadding: 5,
				tickRotation: 0,
				legend: "KGs CO2 released",
				legendOffset: -60,
				legendPosition: "middle",
			}}
			enableGridX={false}
			enableGridY={false}
			pointSize={10}
			pointColor={{ theme: "background" }}
			pointBorderWidth={2}
			pointBorderColor={{ from: "serieColor" }}
			pointLabelYOffset={-12}
			useMesh={true}
		/>
	);
>>>>>>> parent of 2d88a93 (flight added)
};

export default OverviewChart;
