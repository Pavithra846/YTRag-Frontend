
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
}
function ChatWindow({  question,  messages,  onQuestionChange, selectedFiles, onFilesChange, onSend}: ChatWindowProps) {

  return (
    <main className="chat-area">
      {messages.length === 0 && (
      <div className="welcome">
        <h1>Welcome to YTRag</h1>
        <p>Upload your PDF and start asking questions.</p>
      </div>
      )}

      <div className="messages">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.role}`}>
            {message.content}
          </div>
          
        ))}
       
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
              <span>📎</span>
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
