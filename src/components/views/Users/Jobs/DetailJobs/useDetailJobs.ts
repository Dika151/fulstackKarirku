import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import { jobService } from "@/services/job.service";
import { IJob } from "@/types/job";

const useDetailJob = () => {
  const router = useRouter();

  const { id } = router.query;

  const [job, setJob] = useState<IJob | null>(null);

  const [loading, setLoading] = useState(true);

  const fetchDetailJob = async () => {
    try {
      const res = await jobService.getJobById(
        id as string
      );

      setJob(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchDetailJob();
    }
  }, [id]);

  return {
    job,
    loading,
  };
};

export default useDetailJob;