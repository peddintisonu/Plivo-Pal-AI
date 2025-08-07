// The component receives the text to display in the middle of the line
const Separator = ({ text }) => {
	return (
		<div className="separator-message">
			<span>{text}</span>
		</div>
	);
};

export default Separator;
