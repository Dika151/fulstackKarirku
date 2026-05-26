import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: string;
  icon: LucideIcon;
}

const StatsCard = ({ title, value, icon: Icon }: Props) => {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 shadow-lg hover:border-blue-500/30 transition">
      
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
          <Icon className="text-blue-400" size={24} />
        </div>
      </div>
    </div>
  );
};

export default StatsCard;