import { useState } from "react";
import { Search, Send, Paperclip, MoreVertical, ArrowLeft, Info } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../Components/Navbar";

const Chat = () => {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([
    {
      id: 1,
      name: "StartupX",
      jobTitle: "สร้าง Landing Page สำหรับ SaaS Product",
      lastMessage: "ขอบคุณที่สนใจงานนี้ครับ",
      time: "10:30",
      unread: 2,
      avatar: "SX",
      isOnline: true,
    },
    {
      id: 2,
      name: "Enterprise Solutions",
      jobTitle: "API Development & Integration",
      lastMessage: "คุณพร้อมเริ่มงานเมื่อไหร่?",
      time: "09:15",
      unread: 0,
      avatar: "ES",
      isOnline: false,
    },
    {
      id: 3,
      name: "Design Studio",
      jobTitle: "ออกแบบ UI/UX ใหม่สำหรับ Web App",
      lastMessage: "ส่ง Portfolio มาให้ดูได้ไหมครับ",
      time: "เมื่อวาน",
      unread: 1,
      avatar: "DS",
      isOnline: true,
    },
  ]);

  const [messages, setMessages] = useState({
    1: [
      {
        id: 1,
        text: "สวัสดีครับ ผมสนใจงานสร้าง Landing Page นี้มาก",
        sender: "me",
        time: "10:25",
      },
      {
        id: 2,
        text: "สวัสดีครับ ขอบคุณที่สนใจงานนี้ครับ คุณมีประสบการณ์กับ React และ Tailwind CSS มากแค่ไหนครับ?",
        sender: "other",
        time: "10:26",
      },
      {
        id: 3,
        text: "ผมมีประสบการณ์ 3 ปีกับ React และใช้ Tailwind CSS มาประมาณ 2 ปีครับ มีผลงานที่เกี่ยวข้องหลายชิ้น",
        sender: "me",
        time: "10:28",
      },
      {
        id: 4,
        text: "ขอบคุณที่สนใจงานนี้ครับ",
        sender: "other",
        time: "10:30",
      },
    ],
    2: [
      {
        id: 1,
        text: "สวัสดีครับ ผมสนใจงาน API Development นี้",
        sender: "me",
        time: "09:10",
      },
      {
        id: 2,
        text: "คุณพร้อมเริ่มงานเมื่อไหร่?",
        sender: "other",
        time: "09:15",
      },
    ],
    3: [
      {
        id: 1,
        text: "สวัสดีครับ ผมสนใจงานออกแบบ UI/UX นี้",
        sender: "me",
        time: "เมื่อวาน 14:30",
      },
      {
        id: 2,
        text: "ส่ง Portfolio มาให้ดูได้ไหมครับ",
        sender: "other",
        time: "เมื่อวาน 15:00",
      },
    ],
  });

  const currentChat = chats.find((chat) => chat.id === selectedChat);
  const currentMessages = messages[selectedChat] || [];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    const newMessage = {
      id: currentMessages.length + 1,
      text: message,
      sender: "me",
      time: new Date().toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedChat]: [...(prev[selectedChat] || []), newMessage],
    }));

    setMessage("");
  };

  return (
    <div className="min-h-screen flex flex-1 bg-slate-50">
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left: Chat List */}
        <div className="w-full md:w-96 border-r border-gray-200 bg-white flex flex-col">
          {/* Back Button & Header */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-white">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-700 transition-colors mb-3 group"
            >
              <div className="p-1.5 rounded-lg bg-indigo-100 group-hover:bg-indigo-200 transition-colors">
                <ArrowLeft size={18} />
              </div>
              <span>กลับไปหน้ารวมงาน</span>
            </Link>
          </div>
          
          {/* Search Bar */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="ค้นหาแชท..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Chat List */}
          <div className="flex-1 overflow-y-auto">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setSelectedChat(chat.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat === chat.id ? "bg-indigo-50 border-l-4 border-l-indigo-600" : ""
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                      {chat.avatar}
                    </div>
                    {chat.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-slate-800 truncate">{chat.name}</h3>
                      <span className="text-xs text-gray-500">{chat.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 truncate mb-1">{chat.jobTitle}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                      {chat.unread > 0 && (
                        <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Chat Window */}
        <div className="flex-1 flex flex-col bg-white">
          {currentChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white">
                <div className="flex items-center gap-3">
                  <Link
                    to="/"
                    className="p-2 hover:bg-indigo-50 rounded-lg transition-colors group"
                    title="กลับไปหน้ารวมงาน"
                  >
                    <ArrowLeft size={20} className="text-indigo-600 group-hover:text-indigo-700" />
                  </Link>
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm">
                      {currentChat.avatar}
                    </div>
                    {currentChat.isOnline && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-800">{currentChat.name}</h3>
                    <p className="text-xs text-gray-500">{currentChat.jobTitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Info size={20} className="text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <MoreVertical size={20} className="text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                <div className="space-y-4">
                  {currentMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                          msg.sender === "me"
                            ? "bg-indigo-600 text-white"
                            : "bg-white text-slate-800 border border-gray-200"
                        }`}
                      >
                        <p className="text-sm">{msg.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            msg.sender === "me" ? "text-indigo-200" : "text-gray-400"
                          }`}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <button
                    type="button"
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Paperclip size={20} className="text-gray-600" />
                  </button>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="พิมพ์ข้อความ..."
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                  <button
                    type="submit"
                    className="p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">เลือกการสนทนา</h3>
                <p className="text-sm text-gray-500">เลือกการสนทนาจากรายการเพื่อเริ่มแชท</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;

