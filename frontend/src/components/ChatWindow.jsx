import React, { useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import Separator from "./Separator";

const ChatWindow = ({ messages, isLoading }) => {
	const chatEndRef = useRef(null);

	const scrollToBottom = () => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages, isLoading]);

	return (
		<div className="chat-window">
			{messages.map((msg, index) => {
				if (msg.type === "separator") {
					return <Separator key={index} text={msg.text} />;
				}
				return <MessageBubble key={index} message={msg} />;
			})}

			{isLoading && (
				<div className="typing-indicator">Plivo Pal is typing...</div>
			)}
			<div ref={chatEndRef} />
		</div>
	);
};

export default ChatWindow;
