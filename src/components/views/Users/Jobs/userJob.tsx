import JobCard from "./jobCard";
import useJobs from "./useJob";

const UserJobsView = () => {
  const { jobs, loading } = useJobs();

  return (
    <div className="space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Find Your Dream Job
        </h1>

        <p className="text-zinc-400 mt-2">
          Explore available opportunities
        </p>
      </div>

      {/* Loading */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
            />
          ))}

        </div>
      )}

    </div>
  );
};

export default UserJobsView;