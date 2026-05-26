import { useEffect } from "react";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { jobService } from "@/services/job.service";

const useEditJob = () => {
  const router = useRouter();

  const { id } = router.query;

  const form = useForm();

  const {
    reset,
    handleSubmit,
  } = form;

  // FETCH SINGLE JOB
  const getDetailJob = async () => {
    try {
      const res = await jobService.getJobById(
        id as string
      );

      reset(res.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE JOB
  const submitHandler = handleSubmit(
    async (values) => {
      try {
        await jobService.updateJob(
          id as string,
          values
        );

        router.push("/hrd/job");
      } catch (error) {
        console.log(error);
      }
    }
  );

  useEffect(() => {
    if (id) {
      getDetailJob();
    }
  }, [id]);

  return {
    form,
    submitHandler,
  };
};

export default useEditJob;