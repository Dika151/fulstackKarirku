import { useSession, signOut } from "next-auth/react";
import { Menu, ChevronDown, LogOut, User } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

interface Props {
  setIsOpen?: (value: boolean) => void;
}

const Topbar = ({ setIsOpen }: Props) => {
  const { data: session } = useSession();
  const [open, setOpen] = useState(false);

  const initials = session?.user?.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-zinc-900 relative">

      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">

        {/* Hamburger */}
        {setIsOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-zinc-400 hover:text-white transition"
          >
            <Menu size={22} />
          </button>
        )}

        <div className="text-sm text-zinc-400">
          Welcome back,{" "}
          <span className="text-white font-medium">
            {session?.user.name}
          </span>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* Role Badge */}
        <div
          className={clsx(
            "text-xs px-3 py-1 rounded-full capitalize font-medium",
            session?.user.role === "hrd"
              ? "bg-purple-600/20 text-purple-400 border border-purple-600/30"
              : "bg-blue-600/20 text-blue-400 border border-blue-600/30"
          )}
        >
          {session?.user.role}
        </div>

        {/* Avatar + Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-sm font-semibold">
              {initials}
            </div>
            <ChevronDown
              size={16}
              className={clsx(
                "transition",
                open && "rotate-180"
              )}
            />
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute right-0 mt-3 w-44 bg-zinc-800 border border-zinc-700 rounded-xl shadow-lg py-2">
              <button className="flex items-center gap-2 w-full px-4 py-2 text-sm hover:bg-zinc-700 transition">
                <User size={16} />
                Profile
              </button>

              <button
                onClick={() => signOut()}
                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:bg-zinc-700 transition"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Topbar;