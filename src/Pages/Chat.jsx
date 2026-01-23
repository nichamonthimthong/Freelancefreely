import { useEffect, useState } from "react"
import { Search, Send, Paperclip, MoreVertical, ArrowLeft, Info } from "lucide-react"
import { Link, useOutletContext } from "react-router-dom"
import api from "../api/axios"

const Chat = () => {
  const { socket } = useOutletContext()
  const user = JSON.parse(localStorage.getItem("user"))

  const [chats, setChats] = useState([])
  const [selectedChat, setSelectedChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [message, setMessage] = useState("")

  /* ======================
      Load Conversations
     ====================== */
  useEffect(() => {
    api.get("/conversations").then((res) => {
      setChats(res.data)
    })
  }, [])

  /* ======================
      Load Messages (ครั้งแรก)
     ====================== */
  useEffect(() => {
    if (!selectedChat) return

    api.get(`/conversations/${selectedChat}/messages`).then((res) => {
      setMessages(res.data)
    })
  }, [selectedChat])

  /* ======================
      Socket: join + listen
     ====================== */
  useEffect(() => {
    if (!selectedChat || !socket?.current) return

    socket.current.emit("joinConversation", selectedChat)

    const handleNewMessage = (msg) => {
      setMessages((prev) => {
        // กันข้อความซ้ำ
        if (prev.some((m) => m._id === msg._id)) return prev
        return [...prev, msg]
      })
    }

    socket.current.on("newMessage", handleNewMessage)

    return () => {
      socket.current.off("newMessage", handleNewMessage)
    }
  }, [selectedChat, socket])

  /* ======================
      Send Message
     ====================== */
  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!message.trim() || !selectedChat) return

    await api.post("/messages", {
      conversationId: selectedChat,
      content: message,
    })

    // ❌ ไม่ต้อง setMessages ที่นี่
    // รอ socket ยิงกลับมาแทน
    setMessage("")
  }

  const currentChat = chats.find((c) => c._id === selectedChat)

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* ===== Left Chat List ===== */}
      <div className="w-96 border-r bg-white flex flex-col">
        <div className="p-4 border-b">
          <Link to="/" className="flex items-center gap-2 text-indigo-600">
            <ArrowLeft size={18} /> กลับ
          </Link>
        </div>

        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input className="w-full pl-10 pr-4 py-2 border rounded-xl" placeholder="ค้นหาแชท..." />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat._id}
              onClick={() => setSelectedChat(chat._id)}
              className={`p-4 cursor-pointer hover:bg-gray-50 ${
                selectedChat === chat._id ? "bg-indigo-50 border-l-4 border-indigo-600" : ""
              }`}
            >
              <h3 className="font-semibold">{chat.jobId?.title || "แชททั่วไป"}</h3>
              <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Right Chat Window ===== */}
      <div className="flex-1 flex flex-col bg-white">
        {currentChat ? (
          <>
            {/* Header */}
            <div className="p-4 border-b flex justify-between">
              <div>
                <h3 className="font-semibold">{currentChat.jobId?.title}</h3>
                <p className="text-xs text-gray-500">การสนทนา</p>
              </div>
              <div className="flex gap-2">
                <Info size={20} />
                <MoreVertical size={20} />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-3">
              {messages.map((msg) => {
                const isMe = msg.senderId?._id === user?._id

                return (
                  <div key={msg._id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div className="max-w-[70%] px-4 py-2 rounded-2xl bg-white border">
                      <p>{msg.content}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(msg.createdAt).toLocaleTimeString("th-TH")}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 border-t flex gap-2">
              <Paperclip />
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 px-4 py-2 border rounded-xl"
                placeholder="พิมพ์ข้อความ..."
              />
              <button className="bg-indigo-600 text-white px-4 rounded-xl">
                <Send size={18} />
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            เลือกแชทเพื่อเริ่มสนทนา
          </div>
        )}
      </div>
    </div>
  )
}

export default Chat
