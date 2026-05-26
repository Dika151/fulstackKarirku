const jobs = [
  {
    title: "Frontend Developer",
    type: "Fulltime",
    applicants: 24,
    status: "Open",
  },
  {
    title: "UI/UX Designer",
    type: "Remote",
    applicants: 12,
    status: "Open",
  },
  {
    title: "Backend Engineer",
    type: "Hybrid",
    applicants: 18,
    status: "Closed",
  },
];

const RecentJobs = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold">
          Recent Jobs
        </h2>

        <button className="text-sm text-blue-400 hover:underline">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400">
              <th className="text-left py-3">Position</th>
              <th className="text-left py-3">Type</th>
              <th className="text-left py-3">Applicants</th>
              <th className="text-left py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job, index) => (
              <tr
                key={index}
                className="border-b border-zinc-800 hover:bg-zinc-800/40 transition"
              >
                <td className="py-4 font-medium">
                  {job.title}
                </td>

                <td className="py-4 text-zinc-400">
                  {job.type}
                </td>

                <td className="py-4">
                  {job.applicants}
                </td>

                <td className="py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.status === "Open"
                        ? "bg-green-500/10 text-green-400"
                        : "bg-red-500/10 text-red-400"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default RecentJobs;