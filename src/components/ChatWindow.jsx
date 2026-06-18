import MessageList from "./MessageList"
import MessageInput from "./MessageInput"

const ChatWindow = ({ activeChat, messages, setMessages }) => {
    function handleSend(text) {
        const newMessage = {
            id: crypto.randomUUID(),
            roomId: activeChat.id,
            sender: "Gabrielle",
            text,
            createdAt: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            }),
        }
        setMessages((prev) => [
            ...prev,
            newMessage,
        ])
    }
    return (
        <main className="chat-window">
            <header className="chat-header">
                <div>
                    <h2>{activeChat.name}</h2>
                    <p>3 members online</p>
                </div>
            </header>

            <MessageList roomId={activeChat.id} messages={messages} />
            <MessageInput onSend={handleSend} />
        </main>
    )
}

export default ChatWindow
