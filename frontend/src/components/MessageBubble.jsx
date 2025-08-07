const MessageBubble = ({ message }) => {
	const { text, sender } = message;
	const isUser = sender === "user";

	// Apply different class names based on the sender
	const bubbleClass = `message-bubble ${isUser ? "user" : "bot"}`;

	return <div className={bubbleClass}>{text}</div>;
};

export default MessageBubble;
