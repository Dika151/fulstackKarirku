import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import useCreateJob from "./useCreatedjob";

const CreateJobView = () => {
  const { form, submitHandler } = useCreateJob();

  const {
    register,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Create Job</h1>

        <p className="text-zinc-400 mt-2">Add new job vacancy</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 p-6">
        <form onSubmit={submitHandler} className="space-y-5">
          <div>
            <Label
              htmlFor="title"
              className="text-sm font-medium text-zinc-300"
            >
              Job Title
            </Label>
            <Input
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
              placeholder="Job Title"
              {...register("title")}
            />
            {errors.title && (
              <p className="text-red-500 text-sm">{errors.title?.message}</p>
            )}
          </div>

          <div>
            <Label
              htmlFor="company"
              className="text-sm font-medium text-zinc-300"
            >
              Company
            </Label>
            <Input
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
              placeholder="Company"
              {...register("company")}
            />
            {errors.company && (
              <p className="text-red-500 text-sm">{errors.company?.message}</p>
            )}
          </div>

          <div>
            <Label
              htmlFor="location"
              className="text-sm font-medium text-zinc-300"
            >
              Location
            </Label>
            <Input
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
              placeholder="Location"
              {...register("location")}
            />
            {errors.location && (
              <p className="text-red-500 text-sm">{errors.location?.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="type" className="text-sm font-medium text-zinc-300">
              Job Type
            </Label>
            <select
              {...register("type")}
              className="w-full p-3 rounded-md bg-zinc-950 border border-zinc-800"
            >
              <option value="">Select Type</option>
              <option value="Fulltime">Fulltime</option>
              <option value="Parttime">Parttime</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <textarea
            {...register("description")}
            placeholder="Description"
            className="w-full p-3 rounded-md bg-zinc-950 border border-zinc-800 min-h-[150px]"
          />
          <div>
            <Label
              htmlFor="salary"
              className="text-sm font-medium text-zinc-300"
            >
              Salary
            </Label>
            <Input
              className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
              placeholder="Salary"
              {...register("salary")}
            />
          </div>

          <Button
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700"
          >
            {isSubmitting ? "Creating..." : "Create Job"}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default CreateJobView;
