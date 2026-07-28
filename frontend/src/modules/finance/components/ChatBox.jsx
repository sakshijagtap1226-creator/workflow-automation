import MessageBubble from "./MessageBubble";
import "./FinanceAI.css";

function ChatBox({ messages }) {
  return (
    <div className="chat-box">

      {messages.length === 0 ? (
        <div className="empty-chat">
          Start chatting with Finance AI...
        </div>
      ) : (
        messages.map((msg, index) => (
          <MessageBubble
            key={index}
            sender={msg.sender}
            message={msg.message}
          />
        ))
      )}

    </div>
  );
}

export default ChatBox;