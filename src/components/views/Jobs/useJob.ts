import  { useState, useEffect,   } from "react";
import { jobService } from "@/services/job.service";
import { IJob } from "@/types/job";

const useJob = () => {

    const [jobs, setJobs] = useState<IJob[]>([]);
    const [loading, setLoading] = useState(true);

    const fecthJobs = async () => {
        try {
            const response = await jobService.getJobs();
            setJobs(response.data.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
}

const deleteJob = async (id: string) => {
    try {
        await jobService.deleteJob(id);
        fecthJobs();
    } catch (error) {
        console.log(error);
    }
}

useEffect(() => {
    fecthJobs();
}, []);

    return {
        jobs,
        loading,
        deleteJob,
    }
}
export default useJob;