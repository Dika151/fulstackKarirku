import AuthLayout from "@/components/layouts/AuthLayout";
import LoginView from "@/components/views/Loginview";

const LoginPage = () => {
  return (
    <AuthLayout title="Login - KarirKu">
      <LoginView />
    </AuthLayout>
  );
};

export default LoginPage;