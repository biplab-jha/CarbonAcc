<<<<<<< HEAD
import Home from "scenes/home";
=======
>>>>>>> parent of 2d88a93 (flight added)
import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import { useMemo } from "react";
import { useSelector } from "react-redux";
<<<<<<< HEAD
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
=======
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
>>>>>>> parent of 2d88a93 (flight added)
import { themeSettings } from "theme";
import Layout from "scenes/layout";
import Login from "scenes/login";
import Register from "scenes/register";
import PrivateRoute from "components/PrivateRoute";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

<<<<<<< HEAD
/* DASHBOARD & CORE */
import Dashboard from "scenes/dashboard";
import EnvironmentMetrics from "scenes/environmentMetrics";

/* FOR YOU */
=======
import Dashboard from "scenes/dashboard";
import EnvironmentMetrics from "scenes/environmentMetrics";

>>>>>>> parent of 2d88a93 (flight added)
import WaterUsage from "scenes/forYou/waterUsage";
import EcofriendlyTips from "scenes/forYou/ecofriendlyTips";
import WHOstandards from "scenes/forYou/whoStandards";
import CarbonFootprint from "scenes/forYou/carbonFootprint";

<<<<<<< HEAD
/* NEWS */
=======
>>>>>>> parent of 2d88a93 (flight added)
import TopHeadlines from "scenes/newsAndEvents/topHeadlines";
import LocalNews from "scenes/newsAndEvents/local";
import GlobalNews from "scenes/newsAndEvents/global";

<<<<<<< HEAD
/* NEW ROUTES */
import Individual from "scenes/individual";
import Industrial from "scenes/industrial";

function App() {
  const mode = useSelector((state) => state.global.mode);
  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);

  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ToastContainer />

        <Routes>
          {/* ================= PUBLIC ROUTES ================= */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* ================= PROTECTED ROUTES ================= */}
          <Route element={<PrivateRoute />}>
            <Route element={<Layout />}>

              {/* MAIN */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/envmetrics" element={<EnvironmentMetrics />} />

              {/* USER TYPES */}
              <Route path="/individual" element={<Individual />} />
              <Route path="/industrial" element={<Industrial />} />

              {/* FOR YOU */}
              <Route path="/water-usage" element={<WaterUsage />} />
              <Route path="/ecofriendly-tips" element={<EcofriendlyTips />} />
              <Route path="/who-standards" element={<WHOstandards />} />
              <Route path="/carbon-footprint" element={<CarbonFootprint />} />

              {/* NEWS & EVENTS */}
              <Route path="/top-headlines" element={<TopHeadlines />} />
              <Route path="/local-news" element={<LocalNews />} />
              <Route path="/global-news" element={<GlobalNews />} />

            </Route>
          </Route>
          {/* 🔥 Catch All Route */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
=======
function App() {
	const mode = useSelector((state) => state.global.mode);
	const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
	return (
		<BrowserRouter>
			<ThemeProvider theme={theme}>
				<CssBaseline />
				<ToastContainer />
				<Routes>
					<Route path="" element={<PrivateRoute />}>
						<Route element={<Layout />}>
							{" "}
							{/* will exist on every page. Eg, navbar and sidebar. */}
							<Route path="/" element={<Navigate to="/dashboard" replace />} />
							{/* general */}
							<Route path="/dashboard" element={<Dashboard />} />
							<Route path="/envmetrics" element={<EnvironmentMetrics />} />
							{/* For You */}
							<Route path="/water-usage" element={<WaterUsage />} />
							<Route path="/ecofriendly-tips" element={<EcofriendlyTips />} />
							<Route path="/who-standards" element={<WHOstandards />} />
							<Route path="/carbon-footprint" element={<CarbonFootprint />} />
							{/* news and events */}
							<Route path="/top-headlines" element={<TopHeadlines />} />
							<Route path="/local-news" element={<LocalNews />} />
							<Route path="/global-news" element={<GlobalNews />} />
						</Route>
					</Route>
					<Route>
						<Route path="/login" element={<Login />} />
						<Route path="/register" element={<Register />} />
					</Route>
				</Routes>
			</ThemeProvider>
		</BrowserRouter>
	);
>>>>>>> parent of 2d88a93 (flight added)
}

export default App;
