import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { month: "Jan", applicants: 20 },
  { month: "Feb", applicants: 35 },
  { month: "Mar", applicants: 28 },
  { month: "Apr", applicants: 45 },
  { month: "May", applicants: 52 },
  { month: "Jun", applicants: 40 },
];

const ApplicantChart = () => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      
      <div className="mb-6">
        <h2 className="text-lg font-semibold">
          Applicant Analytics
        </h2>

        <p className="text-sm text-zinc-400 mt-1">
          Monthly applicant statistics
        </p>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorApplicants" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <XAxis
              dataKey="month"
              stroke="#71717a"
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="applicants"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorApplicants)"
            />
          </AreaChart>

        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ApplicantChart;