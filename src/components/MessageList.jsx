import { useRef, useEffect } from "react"

const MessageList = ({ roomId, messages }) => {
    const roomMessages = messages.filter((message) => message.roomId === roomId)
    const bottomRef = useRef(null)

    const groupedMessages = []
    roomMessages.forEach((message) => {
        const lastGroup = groupedMessages[groupedMessages.length - 1]

        if (lastGroup && lastGroup.sender === message.sender) {
            lastGroup.messages.push(message)
        } else {
            groupedMessages.push({
                sender: message.sender,
                messages: [message],
            })
        }
    })

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        })
    }, [roomMessages.length])

    return (
        <div className='message-list'>
            {
                groupedMessages.map((group, index) => (
                    <div className="message-group" key={index}>
                        {group.sender !== "Gabrielle" && (<h4>{group.sender}</h4>)}

                        {group.messages.map((message) => (
                            <div className={message.sender==="Gabrielle" ? "message-bubble own" : "message-bubble"} key={message.id}>
                                <p>{message.text}</p>
                                <span>{message.createdAt}</span>
                            </div>
                        ))}
                    </div>
                ))
            }
            <div ref={bottomRef}></div>
        </div>
    )
}

export default MessageList
