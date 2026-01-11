import { createContext, useContext, useEffect, useState } from "react"
<<<<<<< HEAD
import LoadingModal from "../Components/LoadingModal"
import { loadingStore } from "../stores/loadingstore"

=======
<<<<<<< HEAD
import LoadingModal from "../Components/LoadingModal"
import { loadingStore } from "../stores/loadingstore"

=======
import { loadingStore } from "../stores/loadingStore"
import LoadingModal from "../Components/LoadingModal"
>>>>>>> b832ffc9ff93b7f80328a04751999eff25c00b45
>>>>>>> 9634b1acde3a82529e94c7024c358a7d588eb6f3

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
