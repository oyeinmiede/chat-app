// import { useState } from "react"

const Sidebar = ({ chats, activeChat, setActiveChat, messages }) => {
    return (
        <aside className="sidebar">
            <h2>Messages</h2>
            <div className="chat-list">
                {
                    chats.map((chat) => {
                        const chatMessages = messages.filter((message) => message.roomId === chat.id)
                        const lastMessage = chatMessages[chatMessages.length - 1]
                        return (
                            <button
                                key={chat.id}
                                className={
                                    activeChat.id === chat.id
                                        ? "chat-item active"
                                        : "chat-item"
                                }
                                onClick={() => setActiveChat(chat)}
                            >
                                <div className="chat-item-top">
                                    <div className="chat-avatar">
                                        {chat.name.charAt(0)}
                                    </div>
                                    <div className="chat-info">
                                        <h4>{chat.name}</h4>
                                        <p className="chat-preview">
                                            {lastMessage?.text || "No message yet."}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        )
                    })
                }
            </div>
        </aside>
    )
}

export default Sidebar
