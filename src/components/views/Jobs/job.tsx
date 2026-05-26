import Router from "next/router";
import { Plus } from "lucide-react";
import useJob from "./useJob";
import JobTable from "./jobTable";
import Link from "next/link";

const JobView = () => {
  const { jobs, loading, deleteJob } = useJob();
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manage Jobs</h1>

          <p className="text-zinc-400 mt-2">Manage all job vacancies</p>
        </div>

        <Link
          href="/hrd/createJob"
          className="bg-blue-600 hover:bg-blue-500 transition px-4 py-2 rounded-xl flex items-center gap-2"
        >
          <Plus size={18} />
          Create Job
        </Link>
      </div>

      {/* Table */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <JobTable jobs={jobs} deleteJob={deleteJob} />
      )}
    </div>
  );
};
export default JobView;
