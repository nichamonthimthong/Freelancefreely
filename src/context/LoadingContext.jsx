import { createContext, useContext, useEffect, useState } from "react"
import { loadingStore } from "../stores/loadingStore"
import LoadingModal from "../Components/LoadingModal"

const LoadingContext = createContext()

export const LoadingProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)

  // 🔥 จุดสำคัญที่สุด
  useEffect(() => {
    loadingStore.set(setLoading)
  }, [])

  return (
    <LoadingContext.Provider value={{ loading }}>
      {children}
      <LoadingModal />
    </LoadingContext.Provider>
  )
}

export const useLoading = () => useContext(LoadingContext)
