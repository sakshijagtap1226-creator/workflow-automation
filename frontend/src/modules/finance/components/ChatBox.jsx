import React, { memo } from "react";
import "../styles/FinanceAI.css";

const ChatBox = ({ messages }) => {

    if (!messages.length) {

        return (

            <div className="placeholder">

                🤖 Hello!
                <br /><br />
                Ask me anything about your finance data.

            </div>

        );

    }

    return (

        <div className="chat-messages">

            {messages.map((msg, index) => (

                <div
                    key={index}
                    className={
                        msg.sender === "user"
                            ? "user-message"
                            : "ai-message"
                    }
                >

                    <div className="avatar">

                        {msg.sender === "user"
                            ? "👤"
                            : "🤖"}

                    </div>

                    <div className="message-content">

                        <div className="message-text">

                            {msg.message}

                        </div>

                        <div className="message-time">

                            {msg.time}

                        </div>

                    </div>

                </div>

            ))}

        </div>

    );

};

export default memo(ChatBox);