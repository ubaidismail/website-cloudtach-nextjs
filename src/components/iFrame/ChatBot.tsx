// app/components/ChatbaseWidget.tsx
"use client";
import { useState } from "react";

export default function ChatbaseWidget() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

  return (
    <>
      {/* Floating chat button */}
      <button
        onClick={toggleChat}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#000000", // Color of the button
          color: "white",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          border: "none",
          fontSize: "30px",
          cursor: "pointer",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        💬
      </button>

      {/* Chat Popup (Iframe) */}
      {isChatOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "80px", // Space above the floating button
            right: "20px",
            width: "350px",
            height: "500px",
            backgroundColor: "white",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            borderRadius: "8px",
            zIndex: 9999,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <iframe
            src="https://www.chatbase.co/chatbot-iframe/Im4E8PhhXGemTFDY93arp"
            width="100%"
            height="100%"
            frameBorder="0"
            style={{
              border: "none",
              borderRadius: "8px",
            }}
          ></iframe>

          {/* Close button */}
          <button
            onClick={toggleChat}
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              backgroundColor: "white",
              color: "white",
              fontSize: "18px",
              borderRadius: "50%",
              padding: "5px",
              cursor: "pointer",
              border: "none",
            }}
          >
            ✖
          </button>
        </div>
      )}
    </>
  );
}
