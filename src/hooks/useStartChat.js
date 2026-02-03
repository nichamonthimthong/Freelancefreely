import { db } from "../firebase"
import { collection, query, where, getDocs, addDoc, serverTimestamp, doc, updateDoc } from "firebase/firestore"
import { useNavigate } from "react-router-dom"
import Swal from "sweetalert2"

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
      Swal.fire("เกิดข้อผิดพลาด!", "ไม่สามารถแชทกับตัวเองได้", "error")
    }
    const chatBasePath = currentUser.role === "admin" ? "/admin/chat" : "/chat"
    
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

      const safeCurrentName = currentUser.name || "ไม่ระบุชื่อ"
      const safeCurrentPic = currentProfile || ""
      const safeTargetName = targetUserName || "ไม่ระบุชื่อ"
      const safeTargetPic = targetUserPic || ""
      const participantDetails = {
        [currentUserId]: {
          name: safeCurrentName,
          pic: safeCurrentPic,
        },
        [targetUserId]: {
          name: safeTargetName,
          pic: safeTargetPic,
        },
      }

      if (existingChatId) {
        const chatDocRef = doc(db, "chats", existingChatId)
        await updateDoc(chatDocRef, {
          participantDetails: participantDetails, // ทับข้อมูลเดิมด้วยตัวล่าสุด
          updatedAt: serverTimestamp()
        })
        navigate(`${chatBasePath}?id=${existingChatId}`)
      } else {
        const newChatRef = await addDoc(collection(db, "chats"), {
          participants: [currentUserId, targetUserId],
          participantDetails: participantDetails,
          lastMessage: "เริ่มการสนทนา",
          updatedAt: serverTimestamp(),
        })
        navigate(`${chatBasePath}?id=${newChatRef.id}`)
      }
    } catch (error) {
      console.error("Error starting chat:", error)
    }
  }

  return { startChat }
}
