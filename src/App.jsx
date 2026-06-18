import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import './App.css'
import { chats } from './data/chats'
import { messages as initialMessages } from "./data/messages";

function App() {
  const [activeChat, setActiveChat] = useState(() => {
    const savedChat = localStorage.getItem(
      "active-chat"
    )
    return savedChat
      ? JSON.parse(savedChat)
      : chats[0]
  })
  const [messages, setMessages] = useState(() => {
    const savedMessages = localStorage.getItem(
      "chat-messages"
    )
    return savedMessages
      ? JSON.parse(savedMessages)
      : initialMessages
  })

  useEffect(() => {
    localStorage.setItem(
      "chat-messages",
      JSON.stringify(messages)
    )
  }, [messages])

  useEffect(() => {
    localStorage.setItem(
      "active-chat",
      JSON.stringify(activeChat)
    )
  }, [activeChat])

  return (
    <>
      <div className="app">
        <Sidebar 
          chats={chats}
          activeChat={activeChat}
          setActiveChat={setActiveChat}
          messages={messages}
        />

        <ChatWindow 
          activeChat={activeChat} 
          messages={messages}
          setMessages={setMessages}
        />
      </div>
    </>
  )
}

export default App
