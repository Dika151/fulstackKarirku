import { useEffect, useState } from "react";
import { jobService } from "@/services/job.service";
import { IJob } from "@/types/job";

const useJobs = () => {
  const [jobs, setJobs] = useState<IJob[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const res = await jobService.getJobs();

      setJobs(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return {
    jobs,
    loading,
  };
};

export default useJobs;