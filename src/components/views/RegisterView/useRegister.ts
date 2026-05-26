import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";
import { authService } from "@/services/auth.service";
import { z } from "zod";
import { useState } from "react";

const registerSchema = z.object({
  name: z.string().min(3, "Nama minimal 3 karakter"),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  role: z.enum(["user", "hrd"]),
});

type RegisterForm = z.infer<typeof registerSchema>;

const useRegister = () => {
  const router = useRouter();

  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      role: "user", // default role
    },
  });

  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const { handleSubmit, formState, reset } = form;

  const submitHandler = handleSubmit(async (values) => {
    try {
      await authService.register(values);

      // auto login setelah register
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
      });

      if (result?.ok) {
        reset();

        if (values.role === "hrd") {
          router.push("/hrd/dashboard");
        } else {
          router.push("/user/dashboard");
        }
      } else {
        console.error("Login after register failed:", result?.error);
      }
    } catch (error) {
      console.error("Register error:", error);
    }
  });

  return {
    form,
    submitHandler,
    formState,
    showPassword,
    togglePassword,
  };
};
export default useRegister;
