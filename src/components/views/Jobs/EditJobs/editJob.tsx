import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import useEditJob from "./useEditJob";

const EditJobView = () => {
  const { form, submitHandler } = useEditJob();

  const {
    register,
    formState: { isSubmitting },
  } = form;

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Edit Job</h1>

        <p className="text-zinc-400 mt-2">Update your vacancy</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 p-6">
        <form onSubmit={submitHandler} className="space-y-5">
          <Input
            className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
            placeholder="Job Title"
            {...register("title")}
          />

          <Input
            className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
            placeholder="Company"
            {...register("company")}
          />

          <Input
            className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
            placeholder="Location"
            {...register("location")}
          />

          <select
            {...register("type")}
            className="w-full p-3 rounded-md bg-zinc-950 border border-zinc-800"
          >
            <option value="Fulltime">Fulltime</option>

            <option value="Parttime">Parttime</option>

            <option value="Remote">Remote</option>

            <option value="Hybrid">Hybrid</option>
          </select>

          <textarea
            {...register("description")}
            placeholder="Description"
            className="w-full p-3 rounded-md bg-zinc-950 border border-zinc-800 min-h-[150px]"
          />

          <Input
            className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
            placeholder="Salary"
            {...register("salary")}
          />

          <Button disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Updating..." : "Update Job"}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default EditJobView;
