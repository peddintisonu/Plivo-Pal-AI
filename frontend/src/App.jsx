import React, { useState } from "react";
import ChatWindow from "./components/ChatWindow";
import InputForm from "./components/InputForm";
import ThemeToggle from "./components/ThemeToggle";
import { useChatHistory } from "./hooks/useChatHistory";
import { useTheme } from "./hooks/useTheme";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api/ask";
const MAX_QUERIES_PER_SESSION = 5;
const SESSION_STORAGE_KEY = "plivo_pal_query_count";
const INITIAL_MESSAGE = {
	text: "Hello! I'm Plivo Pal. How can I assist you today?",
	sender: "bot",
};

function App() {
	const { theme, toggleTheme } = useTheme();
	const {
		history: messages,
		addLiveMessage,
		finalizeAndSaveTurn,
	} = useChatHistory();
	const [isLoading, setIsLoading] = useState(false);
	const [isRateLimited, setIsRateLimited] = useState(false);

	const handleSendMessage = async (userQuestion) => {
		try {
			const currentCount = parseInt(
				sessionStorage.getItem(SESSION_STORAGE_KEY) || "0",
				10
			);
			if (currentCount >= MAX_QUERIES_PER_SESSION) {
				if (!isRateLimited) {
					addLiveMessage({
						type: "separator",
						text: `Query limit reached. Please start a new session.`,
					});
					setIsRateLimited(true);
				}
				return;
			}
			sessionStorage.setItem(
				SESSION_STORAGE_KEY,
				(currentCount + 1).toString()
			);
		} catch (error) {
			console.error("Failed to process rate limiting:", error);
		}

		const newUserMessage = { text: userQuestion, sender: "user" };
		addLiveMessage(newUserMessage);
		setIsLoading(true);

		try {
			const response = await fetch(API_URL, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ question: userQuestion }),
			});
			if (!response.ok) throw new Error(`Network response was not ok`);

			const data = await response.json();
			const botAnswerMessage = { text: data.answer, sender: "bot" };
			finalizeAndSaveTurn(botAnswerMessage);
		} catch (error) {
			console.error("Failed to get answer from backend:", error);
			const errorMessage = {
				text: "Sorry, I'm having trouble connecting. Please try again.",
				sender: "bot",
			};
			addLiveMessage(errorMessage);
		} finally {
			setIsLoading(false);
		}
	};

	const displayedMessages = messages.length > 0 ? messages : [INITIAL_MESSAGE];

	return (
		<div className="app-container">
			<header className="app-header">
				<span className="material-symbols-outlined header-icon">smart_toy</span>
				Plivo Pal
				<ThemeToggle theme={theme} toggleTheme={toggleTheme} />
			</header>
			<ChatWindow messages={displayedMessages} isLoading={isLoading} />
			<InputForm
				onSendMessage={handleSendMessage}
				isLoading={isLoading || isRateLimited}
			/>
		</div>
	);
}

export default App;
