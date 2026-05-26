import MainLayout from "@/components/layouts/MainLayout";
import DashboardHRDView from "@/components/views/DashboardHrd";

const HRDPage = () => {
  return (
    <MainLayout title="Dashboard HRD">
      <DashboardHRDView />
    </MainLayout>
  );
};

export default HRDPage;