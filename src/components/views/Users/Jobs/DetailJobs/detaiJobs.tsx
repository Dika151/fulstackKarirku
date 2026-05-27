import { MapPin, Briefcase, Banknote } from "lucide-react";

import { Button } from "@/components/ui/button";

import useDetailJob from "./useDetailJobs";

import ApplyDialog from "../ApplyJobs";


const DetailJobView = () => {
  const { job, loading } = useDetailJob();

  

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!job) {
    return <div>Job not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold">{job.title}</h1>

            <p className="text-zinc-400 text-lg mt-2">{job.company}</p>

            {/* Info */}
            <div className="flex flex-wrap items-center gap-5 mt-6 text-zinc-400">
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                {job.location}
              </div>

              <div className="flex items-center gap-2">
                <Briefcase size={18} />
                {job.type}
              </div>

              <div className="flex items-center gap-2">
                <Banknote size={18} />
                {job.salary}
              </div>
            </div>
          </div>

          {/* Apply Button */}
          <div>
            <ApplyDialog jobId={job._id} />
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
        <h2 className="text-2xl font-semibold mb-5">Job Description</h2>

        <p className="text-zinc-300 leading-8 whitespace-pre-line">
          {job.description}
        </p>
      </div>
    </div>
  );
};

export default DetailJobView;
