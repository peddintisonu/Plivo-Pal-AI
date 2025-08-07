import { useState, useEffect } from "react";

const THEME_KEY = "plivo_pal_theme";

const getInitialTheme = () => {
	// 1. Check for a user's previously saved preference
	const savedTheme = localStorage.getItem(THEME_KEY);
	if (savedTheme) {
		return savedTheme;
	}

	// 2. If no saved theme, check the user's system preference
	if (
		window.matchMedia &&
		window.matchMedia("(prefers-color-scheme: dark)").matches
	) {
		return "dark";
	}

	// 3. Default to light theme
	return "light";
};

export const useTheme = () => {
	const [theme, setTheme] = useState(getInitialTheme);

	const toggleTheme = () => {
		setTheme((prevTheme) => {
			const newTheme = prevTheme === "light" ? "dark" : "light";
			localStorage.setItem(THEME_KEY, newTheme);
			return newTheme;
		});
	};

	useEffect(() => {
		document.documentElement.setAttribute("data-theme", theme);
	}, [theme]);

	return { theme, toggleTheme };
};
