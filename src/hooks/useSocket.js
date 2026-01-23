import { io } from "socket.io-client"
import { useEffect, useRef } from "react"

export default function useSocket(userId) {
  const socketRef = useRef(null)

  useEffect(() => {
    if (!userId) return

    socketRef.current = io("http://localhost:5000", {
      auth: { userId },
      transports: ["websocket"],
    })

    socketRef.current.on("connect", () => {
      console.log("✅ Frontend socket connected:", socketRef.current.id)
      socketRef.current.emit("joinUser", userId)
    })

    socketRef.current.on("disconnect", (reason) => {
      console.log("❌ Frontend socket disconnected:", reason)
    })

    return () => {
      socketRef.current.disconnect()
      socketRef.current = null
    }
  }, [userId])

  return socketRef
}
