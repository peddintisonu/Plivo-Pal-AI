import React, { useState } from "react";

const InputForm = ({ onSendMessage, isLoading }) => {
	const [inputValue, setInputValue] = useState("");

	const handleSubmit = (event) => {
		event.preventDefault();
		if (inputValue.trim() && !isLoading) {
			onSendMessage(inputValue);
			setInputValue("");
		}
	};

	return (
		<form onSubmit={handleSubmit} className="input-form">
			<input
				type="text"
				value={inputValue}
				onChange={(e) => setInputValue(e.target.value)}
				placeholder={isLoading ? "Please wait..." : "Ask anything..."}
				disabled={isLoading}
			/>
			<button type="submit" disabled={isLoading}>
				Send
			</button>
		</form>
	);
};

export default InputForm;
