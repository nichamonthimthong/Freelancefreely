export default function NotificationModal({ notifications, onClose }) {
  return (
    <div className="absolute right-0 mt-2 w-80 bg-white shadow-xl rounded-xl z-50">
      <div className="p-3 font-semibold border-b">แจ้งเตือน</div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.map((n) => (
          <div
            key={n._id}
            className={`p-3 border-b cursor-pointer ${
              !n.isRead ? "bg-indigo-50" : ""
            }`}
          >
            <div className="font-medium">{n.title}</div>
            <div className="text-sm text-gray-600">{n.message}</div>
          </div>
        ))}
      </div>
      <button onClick={onClose} className="w-full p-2 text-sm text-indigo-600">
        ปิด
      </button>
    </div>
  )
}
