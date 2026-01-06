import api from "./axios"

export const userApi = {
  getUserById(userId) {
    return api.get(`/users/${userId}`)
  },
  getAllUsers() {
    return api.get("/users")
  },
  createUser(data) {
    return api.post("/users", data)
  },
  updateUser(data) {
    return api.put(`/users`, data)
  }
}