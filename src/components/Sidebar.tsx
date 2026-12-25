type SidebarProps = {
  onNewChat: () => void;
};

function Sidebar({ onNewChat }: SidebarProps) {
  return (
    <aside className="sidebar">
      <h2 className="logo">YTRag</h2>

      <button className="new-chat-btn" onClick={onNewChat}>+ New Chat</button>

      <h4 className="history-title">Recent Chats</h4>

      <div className="chat-history">
        <p className="chat-item">First Chat</p>
        <p className="chat-item">Second Chat</p>
      </div>
    </aside>
  )
}

export default Sidebar
