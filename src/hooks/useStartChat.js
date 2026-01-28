import { db } from "../firebase"
import { collection, query, where, getDocs, addDoc, serverTimestamp } from "firebase/firestore"
import { useNavigate } from "react-router-dom"

export const useStartChat = () => {
  const navigate = useNavigate()
  const currentUser = JSON.parse(localStorage.getItem("user"))
  const currentProfile = JSON.parse(localStorage.getItem("profilePic"))

  const startChat = async (targetUserId, targetUserName, targetUserPic) => {
    // 1. เช็ค User ปัจจุบัน
    const currentUserId = currentUser?.id || currentUser?._id
    if (!currentUser || !currentUserId) {
      return navigate("/login")
    }

    if (currentUserId === targetUserId) {
      return alert("ไม่สามารถแชทกับตัวเองได้")
    }

    try {
      const chatsRef = collection(db, "chats")
      const q = query(chatsRef, where("participants", "array-contains", currentUserId))

      const querySnapshot = await getDocs(q)
      let existingChatId = null

      querySnapshot.forEach((doc) => {
        const data = doc.data()
        if (data.participants.includes(targetUserId)) {
          existingChatId = doc.id
        }
      })

      if (existingChatId) {
        navigate(`/chat?id=${existingChatId}`)
      } else {
        // --- จุดที่แก้: ใส่ || "" กันไว้ทุกตัว ---

        // เตรียมข้อมูลให้ชัวร์ก่อนส่ง
        const safeCurrentName = currentUser.name || "ไม่ระบุชื่อ"
        const safeCurrentPic = currentProfile || ""

        const safeTargetName = targetUserName || "ไม่ระบุชื่อ"
        const safeTargetPic = targetUserPic || ""

        const newChatRef = await addDoc(collection(db, "chats"), {
          participants: [currentUserId, targetUserId],
          participantDetails: {
            [currentUserId]: {
              name: safeCurrentName,
              pic: safeCurrentPic,
            },
            [targetUserId]: {
              name: safeTargetName,
              pic: safeTargetPic,
            },
          },
          lastMessage: "เริ่มการสนทนา",
          updatedAt: serverTimestamp(),
        })
        navigate(`/chat?id=${newChatRef.id}`)
      }
    } catch (error) {
      console.error("Error starting chat:", error)
    }
  }

  return { startChat }
}
