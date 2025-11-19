import { useState } from "react";
import "./style.css";

export default function Chat() {
  // Chat conversations list
  const conversations = [
    {
      name: "Dr. Smith",
      avatar: "👨‍🏫",
      preview: "Great work on your project...",
    },
    {
      name: "Prof. Johnson",
      avatar: "👩‍🏫",
      preview: "Can you submit your assignment...",
    },
    {
      name: "Dr. Brown",
      avatar: "👨‍🏫",
      preview: "Your grades are ready for review...",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const activeChat = conversations[activeIndex];

  function handleSelectConversation(index) {
    setActiveIndex(index);
    setMessages([]); // reset messages when switching chat
  }

  function handleSend() {
    if (!inputValue.trim()) return;

    const newMsg = {
      text: inputValue,
      sender: "you",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages([...messages, newMsg]);
    setInputValue("");
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") {
      handleSend();
    }
  }

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <span className="logo-icon">👥</span>
            <span className="logo-text">EduConnect</span>
          </div>

          <div className="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/profile">Profile</a></li>
            <li><a className="active">Chat</a></li>
            <li><a href="/progress">Progress</a></li>
            <li><a href="/meetings">Meetings</a></li>
            <li><a className="logout-btn">Logout</a></li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="container chat-container">

          {/* Chat Sidebar */}
          <div className="chat-sidebar">
            <h2>Conversations</h2>

            <div className="conversations-list">
              {conversations.map((conv, index) => (
                <div
                  key={index}
                  className={`conversation-item ${activeIndex === index ? "active" : ""}`}
                  onClick={() => handleSelectConversation(index)}
                >
                  <div className="conversation-avatar">{conv.avatar}</div>
                  <div className="conversation-info">
                    <p className="conversation-name">{conv.name}</p>
                    <p className="conversation-preview">{conv.preview}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Main */}
          <div className="chat-main">

            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-header-info">
                <h2>{activeChat.name}</h2>
                <p>Online</p>
              </div>

              <div className="chat-actions">
                <button className="icon-btn">📞</button>
                <button className="icon-btn">📹</button>
                <button className="icon-btn">ℹ️</button>
              </div>
            </div>

            {/* Messages */}
            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`chat-message ${msg.sender}`}>
                  <div className="msg-text">{msg.text}</div>
                  <div className="msg-time">{msg.time}</div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="chat-input-area">
              <input
                type="text"
                className="chat-input"
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button className="send-btn" onClick={handleSend}>➤</button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
