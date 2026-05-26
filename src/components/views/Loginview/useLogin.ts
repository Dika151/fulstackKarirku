import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useState } from "react";

const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

type LoginForm = z.infer<typeof loginSchema>;

const useLogin = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  const { handleSubmit, formState } = form;

  const submitHandler = handleSubmit(async (values) => {
    setErrorMessage(null); // reset error

    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
    });

    if (!result?.ok) {
      setErrorMessage("Email atau password salah");
      return;
    }

    const session = await getSession();

    if (session?.user.role === "hrd") {
      router.push("/hrd/dashboard");
    } else {
      router.push("/user/dashboard");
    }
  });

  return {
    form,
    formState,
    submitHandler,
    showPassword,
    setShowPassword,
    errorMessage,
  };
};

export default useLogin;