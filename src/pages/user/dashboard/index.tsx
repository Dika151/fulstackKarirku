import MainLayout from "@/components/layouts/MainLayout";
import DashboardUserView from "@/components/views/DashboardUser";

const UserPage = () => {
  return (
    <MainLayout title="Dashboard User">
      <DashboardUserView />
    </MainLayout>
  );
};

export default UserPage;