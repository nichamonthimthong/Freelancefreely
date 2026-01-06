import api from "./axios"

export const jobApi = {
  getJobById(jobId) {
    return api.get(`/jobs/${jobId}`)
  },

  getAllJobs() {
    return api.get("/jobs")
  },

  createJob(data) {
    return api.post("/jobs", data)
  },
  
  applyJob(jobId, formData) {
    return api.post(`/jobs/${jobId}/apply`, formData)
  },

  getMyApplications() {
    return api.get("/applications/me")
  },

  getApplicationsByJob(jobId) {
    return api.get(`/jobs/${jobId}/applications`)
  },

  updateStatus(appId, status) {
    return api.patch(`/applications/${appId}`, { status })
  },
}
