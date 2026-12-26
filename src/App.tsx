import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import { useState } from 'react'
import './App.css'
import type { AskRequest } from "./types/api"
import { createChat } from "./services/chatService"
import {
  askQuestion,
  uploadDocuments as uploadDocumentsRequest
} from "./services/chatService";

function App() {
  type Message = {
  role: 'user' | 'assistant'
  content: string
  }
  const welcomeMessages = [
  "What would you like to learn today?",
  "Ready to explore your documents?",
  "Have a PDF? Let's understand it together.",
  "What topic are you curious about today?",
  "Let's turn your documents into knowledge."
]
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [chatId, setChatId] = useState<string | null>(null)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [isAsking, setIsAsking] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [welcomeIndex, setWelcomeIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  async function handleNewChat() {
    try {
      
      setChatId(null)
      setQuestion('')
      setMessages([])
      setSelectedFiles([])
      setWelcomeIndex((prev) =>
    (prev + 1) % welcomeMessages.length
  )
    } catch (error) {
      console.error("Chat creation error:", error)
    }
  }

  
async function handleSend() {
  const currentQuestion = question.trim();

  // Allow sending if either a question or PDF is available
  if (!currentQuestion && selectedFiles.length === 0) return;

  try {
    // 1. Create a chat only if one doesn't exist
    const activeChatId = await getOrCreateChat();

    // 2. Display the user's question
    if (currentQuestion) {
      setMessages((prev) => [
        ...prev,
        { role: "user", content: currentQuestion }
      ]);

      setQuestion("");
    }

    // 3. Upload selected PDFs first
    if (selectedFiles.length > 0) {
      setIsUploading(true);

      const uploadResult = await uploadDocumentsRequest(
        activeChatId,
        selectedFiles
      );

      console.log(
        uploadResult.message,
        uploadResult.indexed_files
      );

      setSelectedFiles([]);
    }

    // 4. Ask the question if one was entered
    if (currentQuestion) {
      setIsAsking(true);

      const request: AskRequest = {
        question: currentQuestion,
        documnet_id: null
      };

      const result = await askQuestion(
        activeChatId,
        request
      );

      // 5. Display assistant response
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: result.answer }
      ]);
    }

  } catch (error) {
    console.error("Chat operation failed:", error);
  } finally {
    setIsUploading(false);
    setIsAsking(false);
  }
}

  async function getOrCreateChat(): Promise<string> {
  if (chatId) {
    return chatId;
  }

  const result = await createChat();

  const activeChatId = result.chat_id;

  if (!activeChatId) {
    throw new Error("Chat creation response did not include chat_id");
  }
  setChatId(activeChatId);
  return activeChatId;
}

  return (
    <div className={`app ${isSidebarOpen ? "sidebar-is-open" : ""}`}>
      <Sidebar onNewChat={handleNewChat}
      isOpen={isSidebarOpen}
      onclose={() => setIsSidebarOpen(false)}/>
      {isSidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setIsSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}
      <ChatWindow
        question={question}
        messages={messages}
        onQuestionChange={setQuestion}
        selectedFiles={selectedFiles}
        onFilesChange={setSelectedFiles}
        onSend={handleSend}
        isAsking={isAsking}
        isUploading={isUploading}
        welcomeMessage={welcomeMessages[welcomeIndex]}
        onMenuClick={() => setIsSidebarOpen(prev => !prev)}
        
      />
    </div>
  )
}

export default App
