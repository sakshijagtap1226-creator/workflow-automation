import "./FinanceAI.css";

function MessageBubble({ sender, message }) {
  return (
    <div
      className={
        sender === "user"
          ? "message user-message"
          : "message ai-message"
      }
    >
      <strong>
        {sender === "user" ? "You" : "Finance AI"}
      </strong>

      <p>{message}</p>
    </div>
  );
}

export default MessageBubble;