import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import { useState ,useEffect} from 'react'
import './App.css'
import { API_BASE_URL } from "./config";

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
  const newchat_id= await createChat()
useEffect(() => {
  console.log("Updated messages:", messages)
}, [messages])
  if (!newchat_id) return
  setQuestion('')
  setMessages([])
  setSelectedFiles([])
}

  async function handleSend() {
    if (!question.trim()) return

    setMessages((prev) => [...prev, { role: 'user',
    content: question.trim()}])
    setQuestion('')

    if (selectedFiles.length > 0){
      await uploadDocuments()
    }
    await askQuestion()
    
  }
  return (
    <div className="app">
      <Sidebar onNewChat={handleNewChat}/>
      <ChatWindow question={question}  messages={messages}  onQuestionChange={setQuestion} selectedFiles={selectedFiles}  onFilesChange={setSelectedFiles}
       onSend={handleSend}/>
    </div>
  ) 

  async function createChat() {
    try {
      const response = await fetch('http://127.0.0.1:8001/chats', {
        method: 'POST',
      })
      
      if (!response.ok) {
        throw new Error('Failed to create chat')
      }
      
      const data = await response.json()
      
      console.log('Created chat:', data)
      
      // Assuming the backend response contains chat_id
      const activeId: string | null = data.chat_id ? String(data.chat_id) : null;
      setChatId(activeId);
      return activeId;

     
    } catch (error) {
      console.error('Chat creation error:', error)
      return null
    }
  }

  async function uploadDocuments() {

    const formData = new FormData()
    selectedFiles.forEach((file) => {
      // Field name ("files") must match what your backend expects
      formData.append("files", file);
    });
    try {
      const response = await fetch(`${API_BASE_URL}/chats/${chatId}/documents`, {
        method: 'POST',
        body: formData,
      })
      
      if (!response.ok) {
        throw new Error('Failed to upload documents')
      }
      
      const data = await response.json()
      
      console.log("Uploaded:", data);
      setSelectedFiles([]); // Clear selected files after upload
      
    } catch (error) {
      console.error('Chat creation error:', error)
      return null
    }
    }

  async function askQuestion()
  {
    try {
      const response = await fetch(`${API_BASE_URL}/chats/${chatId}/ask`, {
        method: 'POST',
        headers: {
      'Content-Type': 'application/json',
    },
        body: JSON.stringify({
        question: question.trim(),
        documnet_id: null,
      // Include documnet_id if AskRequest requires it (or null if optional)
    }),
      })
      if (!response.ok) {
      const errorDetail = await response.json().catch(() => null)
      console.error('API Error:', response.status, JSON.stringify(errorDetail, null, 2))
      return // ✅ Stop here so response.json() isn't read twice
    }
      const data = await response.json()
      console.log('Full response:', data)
      
      setMessages((prev) => [
      ...prev,
      { role: 'assistant', content: data.answer || 'No answer returned.' },
    ])
      } catch (error) {
      console.error('Chat creation error:', error)
      return null
    }
  }
}

export default App
