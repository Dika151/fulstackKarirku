import axios from "axios";

export const jobService = {
  createJob: (payload: any) => axios.post("/api/jobs", payload),

  getJobs: () => axios.get("/api/jobs"),

  deleteJob: (id: string) => axios.delete(`/api/jobs/${id}`),

  getJobById: (id: string) =>
  axios.get(`/api/jobs/${id}`),

  updateJob: (id: string, payload: any) =>
    axios.put(`/api/jobs/${id}`, payload),
};