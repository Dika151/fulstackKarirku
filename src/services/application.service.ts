import axios from "axios";

export const applicationService = {
  applyJob: (payload: any) => axios.post("/api/application", payload),
  getApplications: () => axios.get("/api/application"),
};
