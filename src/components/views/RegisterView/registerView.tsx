import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import useRegister from "./useRegister";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "framer-motion";

const RegisterView = () => {
  const { form, submitHandler, formState, showPassword, togglePassword } =
    useRegister();
  const { register } = form;
  const { errors, isSubmitting, isValid } = formState;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-zinc-950 via-zinc-900 to-black px-8 w-full">
      {/* Logo / Title */}
      <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl font-extrabold text-center tracking-widest glow-title mb-8"
        >
          KARIR<span className="text-blue-500">KU</span>
        </motion.h1>

      <Card className="w-full max-w-md px-8 bg-zinc-900/80 backdrop-blur-sm border border-zinc-800 rounded-2xl shadow-2xl text-white">
        <form onSubmit={submitHandler} className="space-y-5 w-full ">
          <div>
            <h2 className="text-2xl font-bold text-center">
              Create Your Account
            </h2>
            <p className="text-center text-zinc-400 mt-2">
              Join us and start your career journey today!
            </p>
          </div>

          {/* NAME */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-sm font-medium text-zinc-300">
              Name
            </Label>
            <Input
              id="name"
              placeholder="Enter your name"
              className="bg-zinc-800 border-zinc-700 focus-visible:ring-indigo-500"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* EMAIL */}
          <div className="space-y-2">
            <Label
              htmlFor="email"
              className="text-sm font-medium text-zinc-300"
            >
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              className="bg-zinc-800 border-zinc-700 focus-visible:ring-indigo-500"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          {/* PASSWORD */}
          {/* PASSWORD */}
          <div className="space-y-2">
            <Label
              htmlFor="password"
              className="text-sm font-medium text-zinc-300"
            >
              Password
            </Label>

            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className="bg-zinc-800 border-zinc-700 focus-visible:ring-indigo-500 pr-10"
                {...register("password")}
              />

              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}
          </div>

          {/* ROLE */}
          <div className="space-y-2">
            <Label htmlFor="role" className="text-sm font-medium text-zinc-300">
              Role
            </Label>
            <select
              id="role"
              className="w-full px-3 py-2 rounded-md bg-zinc-800 border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
              {...register("role")}
            >
              <option value="user">User</option>
              <option value="hrd">HRD</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm">{errors.role.message}</p>
            )}
          </div>

          {/* BUTTON */}
          <Button
            disabled={!isValid || isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-all"
          >
            {isSubmitting ? "Loading..." : "Create Account"}
          </Button>

          {/* LOGIN LINK */}
          <p className="text-center text-sm text-zinc-400">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-indigo-500 hover:text-indigo-400 hover:underline"
            >
              Login here
            </Link>
          </p>
        </form>
      </Card>
    </div>
  );
};

export default RegisterView;
