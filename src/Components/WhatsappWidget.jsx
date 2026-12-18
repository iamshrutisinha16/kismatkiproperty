import React, { useEffect, useRef, useState } from "react";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaRobot,
  FaTimes,
  FaPaperPlane,
  FaExchangeAlt,
} from "react-icons/fa";

function WhatsappWidget() {
  const whatsappNumber = "918595076589";
  const callNumber = "+918595076589";
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Namaste! Aap property buy, rent, commercial ya exchange ke baare me pooch sakte hain.",
    },
  ]);
  const messagesEndRef = useRef(null);
  const apiBaseUrl =
    process.env.REACT_APP_API_BASE_URL ||
    "https://kismatkiproperty-backend.onrender.com";

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const sendMessage = async (text) => {
    const cleanText = String(text || message).trim();
    if (!cleanText || isSending) return;

    const nextMessages = [...messages, { role: "user", content: cleanText }];
    setMessages(nextMessages);
    setMessage("");
    setIsSending(true);

    try {
      const response = await fetch(`${apiBaseUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: cleanText,
          history: nextMessages
            .slice(-9, -1)
            .map((item) => ({
              role: item.role,
              content: item.content,
            })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Chat unavailable");

      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            "Abhi AI assistant connect nahi ho pa raha. Please +91 85950 76589 par call karein ya WhatsApp par message bhejein.",
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {isOpen && (
        <section className="kkp-chat-window" aria-label="Kismat Ki Property AI chat">
          <header className="kkp-chat-header">
            <div className="kkp-chat-agent">
              <span className="kkp-chat-agent-icon"><FaRobot /></span>
              <div>
                <strong>Property Assistant</strong>
                <small><span /> AI assistant online</small>
              </div>
            </div>
            <button
              type="button"
              className="kkp-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </header>

          <div className="kkp-chat-messages">
            {messages.map((item, index) => (
              <div
                key={`${item.role}-${index}`}
                className={`kkp-chat-message ${item.role}`}
              >
                {item.content}
              </div>
            ))}
            {isSending && (
              <div className="kkp-chat-message assistant kkp-chat-typing">
                <span />
                <span />
                <span />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="kkp-chat-quick-replies">
              <button type="button" onClick={() => sendMessage("Property buy karni hai")}>
                Buy property
              </button>
              <button type="button" onClick={() => sendMessage("Rent ke options")}>
                Rent
              </button>
              <button type="button" onClick={() => sendMessage("Property exchange")}>
                <FaExchangeAlt /> Exchange
              </button>
            </div>
          )}

          <form
            className="kkp-chat-input"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
          >
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="City, budget ya requirement..."
              aria-label="Chat message"
              maxLength={1000}
            />
            <button type="submit" disabled={isSending || !message.trim()} aria-label="Send message">
              <FaPaperPlane />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        title="Chat with AI property assistant"
        className="chat-button ai-chat"
        onClick={() => setIsOpen((current) => !current)}
        aria-label={isOpen ? "Close AI chat" : "Open AI chat"}
      >
        {isOpen ? <FaTimes /> : <FaRobot />}
      </button>

      {/* Call Now Button */}
      <a
        href={`tel:${callNumber}`}
        title="Call us now"
        className="chat-button call"
      >
        <FaPhoneAlt />
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${whatsappNumber}?text=Hi%20Kismat%20Ki%20Property%2C%20I%20am%20interested%20in%20your%20properties`}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with us on WhatsApp"
        className="chat-button whatsapp"
      >
        <FaWhatsapp />
      </a>

      {/* Embedded styles */}
      <style>{`
        .chat-button {
          position: fixed;
          right: 20px;
          z-index: 9999;
          border-radius: 50%;
          padding: 14px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          display: flex;
          justify-content: center;
          align-items: center;
          width: 60px;
          height: 60px;
          animation: pulse 2s infinite;
          color: #fff;
          font-size: 22px;
          transition: transform 0.3s ease;
        }

        .chat-button:hover {
          transform: scale(1.1);
        }

        .chat-button.call {
          bottom: 200px; /* moved further up */
          background-color: #007bff;
        }

        .chat-button.whatsapp {
          bottom: 130px; /* moved further up */
          background-color: #25D366;
          font-size: 24px;
        }

        .chat-button.ai-chat {
          bottom: 60px;
          background: linear-gradient(135deg, #0b63ce, #09448f);
        }

        .kkp-chat-window {
          position: fixed;
          right: 20px;
          bottom: 200px;
          z-index: 10000;
          width: min(370px, calc(100vw - 40px));
          height: 520px;
          max-height: calc(100vh - 230px);
          border-radius: 18px;
          overflow: hidden;
          background: #fff;
          box-shadow: 0 18px 50px rgba(9, 30, 66, 0.28);
          border: 1px solid rgba(11, 99, 206, 0.12);
          display: flex;
          flex-direction: column;
          animation: kkpChatIn 0.2s ease-out;
        }

        .kkp-chat-header {
          height: 68px;
          padding: 12px 14px;
          background: linear-gradient(135deg, #0b63ce, #073a82);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .kkp-chat-agent {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .kkp-chat-agent-icon {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: rgba(255,255,255,0.16);
          font-size: 20px;
        }

        .kkp-chat-agent div {
          display: flex;
          flex-direction: column;
        }

        .kkp-chat-agent strong { font-size: 14px; }
        .kkp-chat-agent small { margin-top: 3px; opacity: 0.85; font-size: 11px; }
        .kkp-chat-agent small span {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #54d68b;
          margin-right: 5px;
        }

        .kkp-chat-close {
          border: 0;
          background: transparent;
          color: #fff;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          cursor: pointer;
        }

        .kkp-chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px 14px;
          background: #f7f9fc;
          scrollbar-width: thin;
        }

        .kkp-chat-message {
          max-width: 82%;
          width: fit-content;
          margin-bottom: 9px;
          padding: 10px 12px;
          border-radius: 14px;
          font-size: 13px;
          line-height: 1.45;
          word-break: break-word;
        }

        .kkp-chat-message.assistant {
          background: #fff;
          color: #24324a;
          border: 1px solid #e4eaf3;
          border-bottom-left-radius: 4px;
        }

        .kkp-chat-message.user {
          margin-left: auto;
          background: #0b63ce;
          color: #fff;
          border-bottom-right-radius: 4px;
        }

        .kkp-chat-typing {
          display: flex;
          gap: 4px;
          padding: 12px 14px;
        }

        .kkp-chat-typing span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #8ba0bd;
          animation: kkpTyping 1s infinite ease-in-out;
        }

        .kkp-chat-typing span:nth-child(2) { animation-delay: 0.15s; }
        .kkp-chat-typing span:nth-child(3) { animation-delay: 0.3s; }

        .kkp-chat-quick-replies {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          padding: 8px 10px 4px;
          background: #fff;
        }

        .kkp-chat-quick-replies button {
          border: 1px solid #d6e2f3;
          background: #f7fbff;
          color: #164b8c;
          border-radius: 999px;
          padding: 7px 9px;
          font-size: 11px;
          cursor: pointer;
        }

        .kkp-chat-input {
          min-height: 64px;
          padding: 10px;
          display: flex;
          gap: 8px;
          align-items: center;
          background: #fff;
          border-top: 1px solid #edf1f7;
        }

        .kkp-chat-input input {
          flex: 1;
          height: 42px;
          border: 1px solid #dce5f1;
          border-radius: 21px;
          outline: none;
          padding: 0 14px;
          font-size: 13px;
        }

        .kkp-chat-input input:focus {
          border-color: #0b63ce;
          box-shadow: 0 0 0 3px rgba(11,99,206,0.08);
        }

        .kkp-chat-input button {
          width: 42px;
          height: 42px;
          border: 0;
          border-radius: 50%;
          background: #0b63ce;
          color: #fff;
          cursor: pointer;
        }

        .kkp-chat-input button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        @keyframes kkpChatIn {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes kkpTyping {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }

        @media (max-width: 480px) {
          .chat-button {
            width: 50px;
            height: 50px;
            padding: 10px;
            font-size: 18px;
          }

          .chat-button.call {
            bottom: 180px; /* mobile: also moved up */
          }

          .chat-button.whatsapp {
            bottom: 110px;
          }

          .chat-button.ai-chat {
            bottom: 50px;
          }

          .kkp-chat-window {
            right: 10px;
            bottom: 160px;
            width: calc(100vw - 20px);
            height: min(520px, calc(100vh - 180px));
            max-height: calc(100vh - 180px);
          }
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
      `}</style>
    </>
  );
}

export default WhatsappWidget;
