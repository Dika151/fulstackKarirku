import {
  Home,
  User,
  Briefcase,
  FileText,
  PlusCircle,
  LogOut,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import clsx from "clsx";
import { Dispatch, SetStateAction } from "react";

interface SidebarProps {
  role?: string;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

const getMenuItems = (role?: string) => {
  if (role === "hrd") {
    return [
      { name: "Dashboard", href: "/hrd/dashboard", icon: Home },
      { name: "Kelola Lowongan", href: "/hrd/job", icon: Briefcase },
      { name: "Buat Lowongan", href: "/hrd/createJob", icon: PlusCircle },
    ];
  }

  return [
    { name: "Dashboard", href: "/user/dashboard", icon: Home },
    { name: "Daftar Lowongan", href: "/user/jobs", icon: Briefcase },
    { name: "Riwayat Lamaran", href: "/user/applications", icon: FileText },
    { name: "Edit Profil", href: "/user/profile", icon: User },
  ];
};

const Sidebar = ({ role, isOpen, setIsOpen }: SidebarProps) => {
  const router = useRouter();
  const pathname = router.pathname;
  const menuItems = getMenuItems(role);

  return (
    <>
      {/* Overlay Mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        className={clsx(
          "fixed lg:static top-0 left-0 h-screen w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 shadow-2xl flex flex-col transition-transform duration-300 z-50",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
        )}
      >
        {/* Close button mobile */}
        <div className="flex justify-between items-center mb-8 lg:hidden">
          <h1 className="text-xl font-bold">KarirKuu</h1>
          <button onClick={() => setIsOpen(false)}>
            <X />
          </button>
        </div>

        {/* Logo Desktop */}
        <div className="mb-10 hidden lg:block">
          <h1 className="text-2xl font-bold">
            KARIR<span className="text-blue-500">KU</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {role === "hrd" ? "HR Dashboard" : "Pencari Kerja"}
          </p>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                  isActive ? "bg-blue-600 shadow-lg" : "hover:bg-slate-700",
                )}
              >
                <Icon
                  size={20}
                  className={clsx(
                    isActive
                      ? "text-white"
                      : "text-slate-400 group-hover:text-white",
                  )}
                />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-slate-700">
          <button
            onClick={() => router.push("/auth/login")}
            className="flex items-center gap-3 text-slate-400 hover:text-red-400 transition"
          >
            <LogOut size={20} />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
