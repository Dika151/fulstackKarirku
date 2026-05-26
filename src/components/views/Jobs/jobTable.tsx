import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import {IJob} from "@/types/job";

interface JobTableProps {
  jobs: IJob[];
  deleteJob: (id: string) => void;
}

const jobTable = ({ jobs, deleteJob }: JobTableProps) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-zinc-800/50 text-zinc-400">
          <tr>
            <th className="text-left p-4">Position</th>

            <th className="text-left p-4">Company</th>

            <th className="text-left p-4">Type</th>

            <th className="text-left p-4">Location</th>

            <th className="text-left p-4">Action</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job) => (
            <tr
              key={job._id}
              className="border-t border-zinc-800 hover:bg-zinc-800/30 transition"
            >
              <td className="p-4 font-medium">{job.title}</td>

              <td className="p-4 text-zinc-400">{job.company}</td>

              <td className="p-4">{job.type}</td>

              <td className="p-4">{job.location}</td>

              <td className="p-4">
                <div className="flex items-center gap-3">
                  <Link
                    href={`/hrd/job/${job._id}/edit`}
                    className="text-blue-400 hover:text-blue-300"
                  >
                    <Pencil size={18} />
                  </Link>

                  <button
                    onClick={() => deleteJob(job._id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default jobTable;
