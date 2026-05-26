import instance from "@/lib/axios";

export const authService = {
  register: (payload: any) => instance.post("/api/Register", payload),
};