import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobService } from "@/services/job.service";
import { useRouter } from "next/router";

const schema = z.object({
  title: z.string().min(3),
  company: z.string().min(3),
  location: z.string().min(2),
  type: z.enum([
    "Fulltime",
    "Parttime",
    "Remote",
    "Hybrid",
  ]),
  description: z.string().min(10),
  salary: z.string(),
});

type FormValues = z.infer<typeof schema>;

const useCreateJob = () => {
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const submitHandler = form.handleSubmit(async (values) => {
    try {
      await jobService.createJob(values);

      router.push("/hrd/job");
    } catch (error) {
      console.log(error);
    }
  });

  return {
    form,
    submitHandler,
  };
};

export default useCreateJob;