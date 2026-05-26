import Head from "next/head";

interface Props {
  title: string;
  children: React.ReactNode;
}

const AuthLayout = ({ title, children }: Props) => {
  return (
    <>
      <Head>
        <title>{title}</title>
      </Head>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black px-4">
        {children}
      </div>
    </>
  );
};

export default AuthLayout;