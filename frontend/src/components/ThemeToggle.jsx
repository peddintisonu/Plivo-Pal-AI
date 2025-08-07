const toggleStyle = {
	background: "var(--bg-tertiary)",
	color: "var(--text-primary)",
	border: "1px solid var(--border-color)",
	borderRadius: "20px",
	padding: "8px 12px",
	cursor: "pointer",
	fontSize: "1.2rem",
	marginLeft: "auto", // Pushes the button to the right
	display: "flex",
	alignItems: "center",
};

const ThemeToggle = ({ theme, toggleTheme }) => {
	return (
		<button onClick={toggleTheme} style={toggleStyle} title="Toggle Theme">
			{/* Show a moon for light theme, sun for dark theme */}
			{theme === "light" ? "🌙" : "☀️"}
		</button>
	);
};

export default ThemeToggle;
