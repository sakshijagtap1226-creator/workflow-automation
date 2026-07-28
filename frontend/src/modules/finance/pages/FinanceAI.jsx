import { useState } from "react";
import { askFinanceAI } from "../services/financeApi";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";

import "../components/FinanceAI.css";

function FinanceAI() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


  const handleSend = async () => {

  if (!message.trim()) return;
  setError("");

  // Save user's message
  const userMessage = {
    sender: "user",
    message: message,
  };

  setMessages((prev) => [...prev, userMessage]);

  const currentMessage = message;

  setMessage("");

  try {
    setLoading(true);

    // Call backend
    const data = await askFinanceAI(currentMessage);

    // Save AI response
    const aiMessage = {
      sender: "ai",
      message: data.response,
    };

    setMessages((prev) => [...prev, aiMessage]);

  }catch (err) {

    console.error(err);

    if (!navigator.onLine) {

        setError("Connection lost.");

    } else {

        setError("Unable to contact AI service.");

    }

  }finally {

    setLoading(false);
  }
};
  return (
    <div className="finance-ai">

      <h1>
        💰 Finance AI Assistant
      </h1>

      <ChatBox messages={messages} />
      {error && (
    <div className="error-message">
        {error}
    </div>
      )}

      <ChatInput
    message={message}
    setMessage={setMessage}
    onSend={handleSend}
    loading={loading}
      />
    </div>
  );
}

export default FinanceAI;