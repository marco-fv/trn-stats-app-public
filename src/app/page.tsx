"use client";
import * as React from "react";
import { Box, CssBaseline, Typography } from "@mui/material";
import StepperComponent from "@/components/StepperComponent";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useEffect, useState } from "react";
import { darkTheme, lightTheme } from "@/utils/theme";
import { ThemeProvider } from "@mui/material/styles";
import ThemeToggle from "@/components/ThemeToggle";

const HomePage: React.FC = () => {
	const prefersDarkMode = useMediaQuery("(prefers-color-scheme: dark)");
	const [theme, setTheme] = useState(prefersDarkMode ? darkTheme : lightTheme);
	const [isDarkMode, setIsDarkMode] = useState(prefersDarkMode);

	useEffect(() => {
		setTheme(isDarkMode ? darkTheme : lightTheme);
	}, [isDarkMode]);

	const toggleTheme = () => {
		setIsDarkMode(!isDarkMode);
	};

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
			<Box px={4} paddingTop={4}>
				<ThemeToggle toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
			</Box>
			<Box padding={4}>
				<Typography variant="h4" gutterBottom>
					Statistics Dashboard
				</Typography>
				<StepperComponent />
			</Box>
		</ThemeProvider>
	);
};

export default HomePage;
