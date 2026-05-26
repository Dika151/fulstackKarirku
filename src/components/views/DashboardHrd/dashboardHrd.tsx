import { Briefcase, Users, BadgeCheck, Clock3 } from "lucide-react";

import StatsCard from "./statsCardHrd";
import ApplicantChart from "./applicantChart";
import RecentJobs from "./recentJob";

const DashboardHRDView = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">HRD Dashboard</h1>

        <p className="text-zinc-400 mt-2">
          Monitor recruitment & manage job postings.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatsCard title="Total Lowongan" value="24" icon={Briefcase} />

        <StatsCard title="Total Pelamar" value="120" icon={Users} />

        <StatsCard title="Interview" value="18" icon={Clock3} />

        <StatsCard title="Accepted" value="8" icon={BadgeCheck} />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <ApplicantChart />
        </div>

        <div>
          <RecentJobs />
        </div>
      </div>
    </div>
  );
};

export default DashboardHRDView;
