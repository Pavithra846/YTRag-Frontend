import { useState } from 'react'
type SidebarProps = {
  onNewChat: () => void;
  isOpen: boolean;
  onclose:()=> void;
};

const sampleChats = [
  {
    id: "1",
    title: "Operating System Questions",
    description: "Questions about uploaded OS PDF",
  },
  {
    id: "2",
    title: "Machine Learning Study",
    description: "ML document summary",
  },
  {
    id: "3",
    title: "Database Concepts",
    description: "Questions about DBMS",
  },
];


function Sidebar({ onNewChat, isOpen, onclose }: SidebarProps) {
  const [activeChat, setActiveChat] = useState<string>("1");
  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <h2 className="logo">📄 PDF ASISTANT</h2>
        <button
          type="button"
          className="sidebar-close-btn"
          onClick={onclose}
          aria-label="Close sidebar"
        >
          ✕
        </button>
      </div>

      <button className="new-chat-btn" onClick={onNewChat}>
        + New Chat
      </button>

      <div className="history-section">
        <h4 className="history-title">RECENT CHATS</h4>

        <div className="history-list">
          {sampleChats.map((chat) => (
            <div
              key={chat.id}
              className={`history-card ${
                activeChat === chat.id ? "active" : ""
              }`}
              onClick={() => setActiveChat(chat.id)}
            >
              <div className="history-card-title">
                <span>💬</span>
                {chat.title}
              </div>

              <p>{chat.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-option">📁 PDF Documents</div>
        <div className="sidebar-option">⚙️ Settings</div>
      </div>
    </aside>
  );
}

export default Sidebar
