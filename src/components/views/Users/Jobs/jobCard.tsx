import Link from "next/link";
import { MapPin, Briefcase } from "lucide-react";
import { IJob } from "@/types/job";

interface Props {
  job: IJob;
}

const JobCard = ({ job }: Props) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 hover:border-blue-500 transition duration-300">

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-xl font-semibold">
          {job.title}
        </h2>

        <p className="text-zinc-400 mt-1">
          {job.company}
        </p>
      </div>

      {/* Info */}
      <div className="space-y-2 text-sm text-zinc-400 mb-6">

        <div className="flex items-center gap-2">
          <MapPin size={16} />
          {job.location}
        </div>

        <div className="flex items-center gap-2">
          <Briefcase size={16} />
          {job.type}
        </div>

      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">

        <span className="text-blue-400 font-medium">
            Gaji: {job.salary ? job.salary : "N/A"}
          
        </span>

        <Link
          href={`/user/jobs/${job._id}/detail`}
          className="bg-blue-600 hover:bg-blue-500 transition px-4 py-2 rounded-xl text-sm"
        >
          View Detail
        </Link>

      </div>
    </div>
  );
};

export default JobCard;