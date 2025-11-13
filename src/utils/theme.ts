import { createTheme } from "@mui/material/styles";

// Define light theme
export const lightTheme = createTheme({
	palette: {
		mode: "light",
		primary: {
			main: "#1976d2",
		},
		background: {
			default: "#fff",
			paper: "#f4f6f8",
		},
	},
	typography: {
		fontFamily: "Arial, sans-serif",
	},
});

// Define dark theme
export const darkTheme = createTheme({
	palette: {
		mode: "dark",
		primary: {
			main: "#90caf9",
		},
		background: {
			default: "#121212",
			paper: "#1d1d1d",
		},
	},
	typography: {
		fontFamily: "Arial, sans-serif",
	},
});
