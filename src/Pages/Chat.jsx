import { useState, useEffect, useRef } from "react"
import { useSearchParams } from "react-router-dom"
import { db } from "../firebase"
import { collection, query, where, onSnapshot, orderBy, addDoc, serverTimestamp, updateDoc, doc, increment } from "firebase/firestore"
import { ArrowLeft, Send, Search, Image as ImageIcon, Smile, X } from "lucide-react"
import imageCompression from "browser-image-compression"
import axios from "axios"

// Helper แปลงเวลา Firebase Timestamp เป็น HH:mm
const formatTime = (timestamp) => {
  if (!timestamp) return ""
  if (timestamp.toDate) return timestamp.toDate().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })
  return new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })
}

const Chat = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const currentChatId = searchParams.get("id")
  const user = JSON.parse(localStorage.getItem("user"))
  const scrollRef = useRef()
  const fileInputRef = useRef(null)

  const [chats, setChats] = useState([])
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")

  const [isUploading, setIsUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null) // เก็บไฟล์ที่เลือก
  const [previewUrl, setPreviewUrl] = useState(null) // URL รูปตัวอย่าง
  const [enlargedImage, setEnlargedImage] = useState(null)

  const CLOUD_NAME = "dxum5yvdm"
  const UPLOAD_PRESET = "chat_upload"

  // 1. ดึงรายการห้องแชท
  useEffect(() => {
    if (!user || !user.id) return
    const q = query(collection(db, "chats"), where("participants", "array-contains", user.id), orderBy("updatedAt", "desc"))
    return onSnapshot(q, (snapshot) => {
      setChats(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })))
    })
  }, [user?.id])

  // 2. ดึงข้อความในห้อง & เคลียร์ unread
  useEffect(() => {
    if (!currentChatId || !user) return

    // เคลียร์ unread
    const chatRef = doc(db, "chats", currentChatId)
    updateDoc(chatRef, { [`unreadCounts.${user.id}`]: 0 }).catch((err) => console.error(err))

    const q = query(collection(db, "chats", currentChatId, "messages"), orderBy("createdAt", "asc"))
    return onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()))
    })
  }, [currentChatId, user?.id])

  // Scroll ไปล่างสุด
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, previewUrl]) // scroll เมื่อมีข้อความใหม่ หรือมี preview

  // --- 3. ฟังก์ชันเลือกไฟล์ (แสดง Preview เท่านั้น ยังไม่อัพโหลด) ---
  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (!file) return

    // เช็คขนาดไฟล์ (3MB)
    if (file.size > 3 * 1024 * 1024) {
      alert("ไฟล์มีขนาดใหญ่เกิน 3MB")
      return
    }

    // สร้าง URL จำลองเพื่อแสดงรูปตัวอย่าง
    const objectUrl = URL.createObjectURL(file)
    setPreviewUrl(objectUrl)
    setSelectedFile(file)
    e.target.value = null // reset input เพื่อให้เลือกไฟล์เดิมซ้ำได้
  }

  // ยกเลิกการส่งรูป
  const clearPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl) // คืน memory
    setPreviewUrl(null)
    setSelectedFile(null)
  }

  // --- 4. ฟังก์ชันส่งข้อความ (จัดการทั้ง รูป และ ข้อความ) ---
  const handleSend = async (e) => {
    e.preventDefault()
    if ((!newMessage.trim() && !selectedFile) || !currentChatId) return

    try {
      setIsUploading(true)

      // หา ID เพื่อนเพื่อแจ้งเตือน
      const currentChatData = chats.find((c) => c.id === currentChatId)
      const partnerId = currentChatData?.participants.find((id) => id !== user.id)

      // A. ถ้ามีรูป -> อัพโหลดรูปก่อน
      if (selectedFile) {
        const options = { maxSizeMB: 0.5, maxWidthOrHeight: 1024, useWebWorker: true }
        const compressedFile = await imageCompression(selectedFile, options)

        const formData = new FormData()
        formData.append("file", compressedFile)
        formData.append("upload_preset", UPLOAD_PRESET)

        // ยิง API Cloudinary
        const res = await axios.post(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, formData)
        const imageUrl = res.data.secure_url

        // บันทึก Message รูปภาพลง Firestore
        await addDoc(collection(db, "chats", currentChatId, "messages"), {
          image: imageUrl,
          type: "image",
          senderId: user.id,
          createdAt: serverTimestamp(),
        })
      }

      // B. ถ้ามีข้อความ -> บันทึก Message ข้อความ
      if (newMessage.trim()) {
        await addDoc(collection(db, "chats", currentChatId, "messages"), {
          text: newMessage,
          senderId: user.id,
          createdAt: serverTimestamp(),
        })
      }

      // C. อัปเดตข้อมูลห้องแชท (Last Message)
      const lastMsgText = selectedFile ? "ส่งรูปภาพ" : newMessage
      await updateDoc(doc(db, "chats", currentChatId), {
        lastMessage: lastMsgText,
        updatedAt: serverTimestamp(),
        [`unreadCounts.${partnerId}`]: increment(1),
      })

      // Reset ค่าต่างๆ หลังส่งเสร็จ
      setNewMessage("")
      clearPreview()
    } catch (error) {
      console.error("Error sending:", error)
      alert("เกิดข้อผิดพลาดในการส่ง")
    } finally {
      setIsUploading(false)
    }
  }

  const currentChatData = chats.find((c) => c.id === currentChatId)
  const currentPartnerId = currentChatData?.participants.find((id) => id !== user.id)
  const currentPartner = currentChatData?.participantDetails[currentPartnerId]

  return (
    <div className="flex h-[calc(100vh-64px)] w-screen bg-slate-50 font-['Prompt'] relative">
      {/* --- Sidebar List --- */}
      <div className={`w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col ${currentChatId ? "hidden md:flex" : "flex"}`}>
        <div className="p-4 border-b border-gray-100">
          <h1 className="text-xl font-bold text-slate-800 mb-4">ข้อความ</h1>
          <div className="relative">
            <input type="text" placeholder="ค้นหาแชท..." className="w-full bg-slate-100 text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all" />
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => {
            const otherId = chat.participants.find((id) => id !== user.id)
            const otherUser = chat.participantDetails[otherId]
            const isActive = currentChatId === chat.id
            const unreadCount = chat.unreadCounts?.[user.id] || 0
            const isUnread = unreadCount > 0

            return (
              <div key={chat.id} onClick={() => setSearchParams({ id: chat.id })} className={`p-4 cursor-pointer transition-all duration-200 flex gap-3 hover:bg-slate-50 ${isActive ? "bg-indigo-50/60 border-r-4 border-indigo-500" : "border-r-4 border-transparent"}`}>
                <div className="relative">
                  <img src={otherUser?.pic || "https://ui-avatars.com/api/?name=" + otherUser?.name} className="w-12 h-12 rounded-full object-cover shadow-sm bg-gray-200" alt="" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className={`truncate ${isUnread ? "font-bold text-slate-900" : "font-semibold text-slate-700"} ${isActive ? "text-indigo-900" : ""}`}>{otherUser?.name}</h3>
                    <span className={`text-[10px] ${isUnread ? "text-indigo-600 font-bold" : "text-gray-400"}`}>{formatTime(chat.updatedAt)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className={`text-sm truncate pr-2 ${isUnread ? "text-slate-900 font-bold" : "text-gray-500 font-normal"}`}>{chat.lastMessage || "ส่งรูปภาพ"}</p>
                    {isUnread && <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full min-w-[20px] text-center font-bold shadow-sm">{unreadCount}</span>}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* --- Chat Area --- */}
      <div className={`flex-1 flex flex-col bg-[#F8FAFC] ${!currentChatId ? "hidden md:flex" : "flex"}`}>
        {currentChatId ? (
          <>
            {/* Chat Header */}
            <div className="h-16 px-4 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center gap-3 sticky top-0 z-10">
              <button onClick={() => setSearchParams({})} className="md:hidden p-2 -ml-2 hover:bg-gray-100 rounded-full text-slate-600">
                <ArrowLeft size={20} />
              </button>
              <img src={currentPartner?.pic || "https://ui-avatars.com/api/?name=" + currentPartner?.name} className="w-10 h-10 rounded-full object-cover shadow-sm" alt="" />
              <div>
                <h2 className="font-bold text-slate-800 text-sm md:text-base leading-tight">{currentPartner?.name}</h2>
                <span className="text-xs text-green-500 font-medium">ออนไลน์</span>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => {
                const isMe = msg.senderId === user.id
                return (
                  <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div className={`flex flex-col max-w-[75%] md:max-w-[60%] ${isMe ? "items-end" : "items-start"}`}>
                      {msg.type === "image" ? (
                        <div className="mb-1">
                          <img src={msg.image} alt="sent image" className="rounded-xl border border-gray-200 max-h-60 w-auto object-cover cursor-pointer hover:opacity-90 transition" onClick={() => setEnlargedImage(msg.image)} />
                        </div>
                      ) : (
                        <div className={`px-4 py-2.5 shadow-sm break-words relative group ${isMe ? "bg-gradient-to-br from-indigo-600 to-indigo-500 text-white rounded-2xl rounded-tr-sm" : "bg-white text-slate-700 border border-gray-100 rounded-2xl rounded-tl-sm"}`}>
                          <span className="text-sm md:text-[15px] leading-relaxed">{msg.text}</span>
                        </div>
                      )}
                      <div className={`text-[10px] mt-1 ${isMe ? "text-gray-400" : "text-gray-400"}`}>{formatTime(msg.createdAt)}</div>
                    </div>
                  </div>
                )
              })}
              <div ref={scrollRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-200 relative">
              {/* --- 1. ส่วนแสดง Preview รูปภาพ (ถ้ามี) --- */}
              {previewUrl && (
                <div className="absolute bottom-full left-0 w-full bg-white/90 backdrop-blur-sm border-t border-gray-200 p-3 flex items-center gap-3 animate-in slide-in-from-bottom-2">
                  <div className="relative group">
                    <img src={previewUrl} alt="Preview" className="h-20 w-auto rounded-lg shadow-md object-cover border border-gray-300" />
                    {/* ปุ่มกากบาทเพื่อยกเลิกรูป */}
                    <button onClick={clearPreview} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-md hover:bg-red-600 transition" type="button">
                      <X size={12} />
                    </button>
                  </div>
                  <div className="text-sm text-gray-500">รูปภาพพร้อมส่ง...</div>
                </div>
              )}

              <form onSubmit={handleSend} className="flex items-end gap-2 max-w-4xl mx-auto">
                <div className="flex gap-2 mb-2.5 text-slate-400">
                  {/* ปุ่มเลือกรูป */}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current.click()}
                    disabled={isUploading || !!selectedFile} // ปิดถ้ากำลังโหลด หรือมีรูปค้างอยู่
                    className={`p-2 hover:bg-slate-100 rounded-full transition ${selectedFile ? "text-indigo-500 bg-indigo-50" : ""}`}
                  >
                    <ImageIcon size={20} />
                  </button>

                  <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleFileSelect} />
                </div>

                <div className="flex-1 bg-slate-100 rounded-3xl flex items-center px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-100 focus-within:bg-white transition-all border border-transparent focus-within:border-indigo-200">
                  <input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:ring-0 outline-none text-slate-700 placeholder-slate-400 py-1.5"
                    placeholder={selectedFile ? "กดส่งเพื่อส่งรูปภาพ..." : "พิมพ์ข้อความ..."}
                    disabled={isUploading}
                  />
                  <button type="button" className="text-slate-400 hover:text-indigo-500 transition ml-2">
                    <Smile size={20} />
                  </button>
                </div>

                {/* ปุ่ม Send */}
                <button
                  type="submit"
                  disabled={isUploading || (!newMessage.trim() && !selectedFile)}
                  className={`p-3 rounded-full shadow-lg transition-all duration-200 flex-shrink-0 mb-0.5 ${!newMessage.trim() && !selectedFile ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105"}`}
                >
                  {isUploading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Send size={18} fill={newMessage.trim() ? "currentColor" : "none"} />}
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-300 bg-slate-50/50">
            <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
              <Send size={40} className="text-indigo-300 ml-2 mt-1" />
            </div>
            <h3 className="text-xl font-bold text-slate-700">ยินดีต้อนรับสู่แชท</h3>
            <p className="text-slate-500 mt-2">เลือกรายชื่อทางซ้ายมือเพื่อเริ่มการสนทนา</p>
          </div>
        )}
      </div>

      {/* --- Lightbox Modal --- */}
      {enlargedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={() => setEnlargedImage(null)}>
          <button onClick={() => setEnlargedImage(null)} className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 p-2 rounded-full transition">
            <X size={32} />
          </button>
          <img src={enlargedImage} alt="Enlarged view" className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  )
}

export default Chat
