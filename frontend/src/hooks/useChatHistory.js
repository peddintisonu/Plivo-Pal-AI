import { useState } from "react";

const HISTORY_KEY = "plivo_pal_chat_history";
const HISTORY_STORAGE_LIMIT = 6;

const getInitialHistory = () => {
	try {
		const rawHistory = localStorage.getItem(HISTORY_KEY);
		return rawHistory ? JSON.parse(rawHistory) : [];
	} catch (error) {
		console.error("Failed to parse chat history from localStorage:", error);
		return [];
	}
};

export const useChatHistory = () => {
	const [history, setHistory] = useState(getInitialHistory);

	const addLiveMessage = (message) => {
		setHistory((prev) => [...prev, message]);
	};

	const finalizeAndSaveTurn = (botMessage) => {
		setHistory((prevHistory) => {
			const newLiveHistory = [...prevHistory, botMessage];
			const historyToSave = newLiveHistory.slice(-HISTORY_STORAGE_LIMIT);
			try {
				localStorage.setItem(HISTORY_KEY, JSON.stringify(historyToSave));
			} catch (error) {
				console.error("Failed to save chat history to localStorage:", error);
			}
			return newLiveHistory;
		});
	};

	return { history, addLiveMessage, finalizeAndSaveTurn };
};
