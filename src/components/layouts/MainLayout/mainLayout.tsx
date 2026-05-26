import { ReactNode, useState } from "react";
import { useSession } from "next-auth/react";
import Sidebar from "../SideBar";
import Topbar from "../TopBar";
import Head from "next/head";

interface Props {
  children: ReactNode;
  title: string;
}

const MainLayout = ({ children, title }: Props) => {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Head>
        <title>{title} | KarirKuu</title>
      </Head>

      <div className="flex min-h-screen bg-zinc-950 text-white">
        <Sidebar
          role={session?.user.role}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />

        <div className=" flex-1 flex flex-col lg:w-full">
          <Topbar setIsOpen={setIsOpen} />
          <main className="p-6">{children}</main>
        </div>
      </div>
    </>
  );
};

export default MainLayout;