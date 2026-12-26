
type Message = {
  role: 'user' | 'assistant'
  content: string
}

type ChatWindowProps = {
  question: string
  messages: Message[]
  onQuestionChange: (value: string) => void
  selectedFiles: File[]
  onFilesChange: (files: File[]) => void
  onSend: () => void
  isAsking : boolean
  isUploading:boolean
  welcomeMessage: string
  onMenuClick:()=> void
}
function ChatWindow({  question,  messages,  onQuestionChange, selectedFiles, isAsking, isUploading, welcomeMessage, onFilesChange, onSend, onMenuClick}: ChatWindowProps) {

  return (
    <main className="chat-area">
      <button
        className="mobile-menu-btn"
        onClick={onMenuClick}
        type="button"
        aria-label="Open sidebar"
      >
        <span />
        <span />
        <span />
      </button>
      {messages.length === 0 && (
      <div className="welcome">
        <h1>{welcomeMessage}</h1>
        <p>
          Ask questions, summarize topics, and understand
          your uploaded PDF documents.
        </p>
      </div>
      )}

      <div className="messages">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.role}`}>
            {message.content}
          </div>
          
        ))}
       {isAsking && (
            <div className="message assistant loading-message">
              Thinking...
            </div>
        )}
        {isUploading && (
        <div className="upload-status">
          <span className="spinner"></span>
          Uploading your PDF...
        </div>
)}
      </div>
      <div className="selected-files">
              {selectedFiles.map((file, index) => (
                <div className="selected-file" key={`${file.name}-${index}`}>
                  <span>{file.name}</span>
              
                  <button onClick={() => handleRemoveFile(index)}>
                    ✕
                  </button>
                </div>
              ))}
          </div>

      <div className="input-area">
          
            <input
                type="text"
                value={question}
                onChange={(e) => onQuestionChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSend()
                }}
                placeholder="Ask something about your documents..."
            />
            <label className="upload-icon-wrapper" title="">
            <input
              type="file"
              accept=".pdf,application/pdf"
              multiple
              id="pdf-upload"
              hidden
              onChange={(e) => {
                const files = Array.from(e.target.files ?? [])
                onFilesChange([...selectedFiles, ...files])
                e.target.value = ''
              }}
            />
              <label htmlFor="pdf-upload" className="upload-button">
                <span className="upload-icon">📎</span>
                <span className="upload-tooltip">Upload files</span>
              </label>
            </label>
            

            <button type="button" onClick={onSend}>Send</button>
          </div>
      
    </main>
  )
  function handleRemoveFile(index: number) {
  onFilesChange(
    selectedFiles.filter((_, i) => i !== index)
  )
}
}

export default ChatWindow
