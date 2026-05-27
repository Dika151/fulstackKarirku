import { useState } from "react";

import { applicationService }
  from "@/services/application.service";

const useApplyJob = (
  jobId: string
) => {

  const [loading, setLoading] =
    useState(false);

  const applyJob = async () => {
    try {
      setLoading(true);

      // sementara fake cv dulu
      await applicationService.applyJob({
        jobId,
        cvUrl:
          "https://dummycv.com/cv.pdf",
      });

      alert("Apply success 🔥");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    applyJob,
    loading,
  };
};

export default useApplyJob;