import RegisterView from "@/components/views/RegisterView";
import AuthLayout from "@/components/layouts/AuthLayout";

const RegisterPage = () => {
  return (
    <AuthLayout title="Daftar Akun KarirKuu">
      <RegisterView />
    </AuthLayout>
  );
}
export default RegisterPage;