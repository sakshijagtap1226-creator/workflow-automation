import React, { useCallback, useEffect, useRef, useState } from "react";
import ChatBox from "../components/ChatBox";
import ChatInput from "../components/ChatInput";
import LoadingSpinner from "../../../commom/LoadingSpinner";
import "../styles/FinanceAI.css";
import { askFinanceAI } from "../services/financeApi";

const FinanceAI = () => {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const chatEndRef = useRef(null);

  useEffect(() => {

    chatEndRef.current?.scrollIntoView({

      behavior: "smooth",

    });

  }, [messages]);

  const handleSend = useCallback(async () => {

    if (!message.trim()) return;

    const userMessage = {

      sender: "user",

      message,

      time: new Date().toLocaleTimeString(),

    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = message;

    setMessage("");

    setLoading(true);

    setError("");

    try {

      const response = await askFinanceAI(currentMessage);

      const aiMessage = {

        sender: "ai",

        message: response.response,

        time: new Date().toLocaleTimeString(),

      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (err) {

      console.error(err);

      setError("AI service unavailable.");

    } finally {

      setLoading(false);

    }

  }, [message]);

  return (

    <div className="finance-ai-container">

      <div className="finance-ai-card">

        <h1 className="title">

          🤖 Finance AI Assistant

        </h1>

        <div className="chat-window">

          <ChatBox messages={messages} />

          {loading && (

            <LoadingSpinner text="AI is thinking..." />

          )}

          <div ref={chatEndRef}></div>

        </div>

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

    </div>

  );

};

export default React.memo(FinanceAI);
