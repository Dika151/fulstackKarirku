import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import Link from "next/link";
import useLogin from "./useLogin";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

const LoginView = () => {
  const { form, formState, submitHandler, showPassword, setShowPassword, errorMessage } =
    useLogin();

  const { register } = form;
  const { errors, isSubmitting, isValid } = formState;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-white px-4 w-full">
      <div className="w-full max-w-md space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl font-extrabold text-center tracking-widest glow-title"
        >
          KARIR<span className="text-blue-500">KU</span>
        </motion.h1>

        <Card className="p-8 bg-zinc-900/80 backdrop-blur border border-zinc-800 shadow-2xl rounded-2xl">
          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <h2 className="text-2xl font-bold text-center">Welcome Back</h2>
              <p className="text-center text-zinc-400 mt-2">
                Please login to your account
              </p>
            </div>

            {/* Email */}
            <div className="space-y-1">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-zinc-300"
              >
                Email
              </Label>
              <Input
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 focus:ring-2 focus:ring-blue-500"
                placeholder="Masukkan email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-red-500 text-sm">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1 relative">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-zinc-300"
              >
                Password
              </Label>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan password"
                className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-400 pr-10 focus:ring-2 focus:ring-blue-500"
                {...register("password")}
              />

              <div
                className="absolute right-3 top-9 cursor-pointer text-zinc-400 hover:text-white"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </div>

              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>

            {errorMessage && (
              <div className="bg-red-500/10 border border-red-500 text-red-400 text-sm p-3 rounded-md">
                {errorMessage}
              </div>
            )}

            <Button
              disabled={!isValid || isSubmitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-all duration-300"
            >
              {isSubmitting ? "Loading..." : "Login"}
            </Button>

            <p className="text-center text-sm text-zinc-400">
              dont have an account?{" "}
              <Link
                href="/auth/register"
                className="text-indigo-500 hover:text-indigo-400 hover:underline"
              >
                Register here
              </Link>
            </p>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default LoginView;
