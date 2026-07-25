import "./FinanceAI.css";

function ChatInput({
  message,
  setMessage,
  onSend,
  loading,
}) {
  return (
    <div className="chat-input">
      <input
        type="text"
        placeholder="Ask finance related questions..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSend();
          }
        }}
      />

      <button
        onClick={onSend}
        disabled={loading}
      >
        {loading ? "Thinking..." : "Send"}
      </button>
    </div>
  );
}

export default ChatInput;