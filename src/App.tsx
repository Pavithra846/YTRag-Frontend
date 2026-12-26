import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import { useState } from 'react'
import './App.css'
import type { AskRequest } from "./types/api";
import {
  askQuestion,
  createChat as createChatRequest,
  uploadDocuments as uploadDocumentsRequest
} from "./services/chatService";

function App() {
  type Message = {
  role: 'user' | 'assistant'
  content: string
  }
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [chatId, setChatId] = useState<string | null>(null)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  async function handleNewChat() {
    try {
      const data = await createChatRequest()
      const activeId = data.chat_id ? String(data.chat_id) : null
      setChatId(activeId)
      setQuestion('')
      setMessages([])
      setSelectedFiles([])
    } catch (error) {
      console.error("Chat creation error:", error)
    }
  }

  async function handleSend() {
    const currentQuestion = question.trim()
    if (!currentQuestion) return
    if (!chatId) return
    let activeChatId = chatId

    setMessages((prev) => [...prev, { role: 'user', content: currentQuestion }])
    setQuestion('')

    if (selectedFiles.length > 0) {
      try {
        const uploadResult = await uploadDocumentsRequest(activeChatId, selectedFiles)
        activeChatId = uploadResult.chat_id
        setChatId(activeChatId)
        console.log(uploadResult.message, uploadResult.indexed_files)
        setSelectedFiles([])
      } catch (error) {
        console.error("Document upload error:", error)
        return
      }
    }
    try {
      const request: AskRequest = {
        question: currentQuestion,
        documnet_id: null
      }
      const result = await askQuestion(activeChatId, request)

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.answer }
      ])
    } catch (error) {
      console.error("Failed to get answer:", error)
    }
  }

  return (
    <div className="app">
      <Sidebar onNewChat={handleNewChat}/>
      <ChatWindow
        question={question}
        messages={messages}
        onQuestionChange={setQuestion}
        selectedFiles={selectedFiles}
        onFilesChange={setSelectedFiles}
        onSend={handleSend}
      />
    </div>
  )
}

export default App
