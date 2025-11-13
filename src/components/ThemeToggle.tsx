import React from "react";
import { Box, Switch, Typography } from "@mui/material";

const ThemeToggle: React.FC<{ toggleTheme: () => void; isDarkMode: boolean }> = ({
	toggleTheme,
	isDarkMode,
}) => {
	return (
		<Box display="flex" alignItems="center">
			<Typography>{isDarkMode ? "Dark Mode" : "Light Mode"}</Typography>
			<Switch checked={isDarkMode} onChange={toggleTheme} />
		</Box>
	);
};

export default ThemeToggle;
