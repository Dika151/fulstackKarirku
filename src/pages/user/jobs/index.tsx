import MainLayout from "@/components/layouts/MainLayout";
import UserJobsView from "@/components/views/Users/Jobs";

const UserJobsPage = () => {
  return (
    <MainLayout title="Jobs">
      <UserJobsView />
    </MainLayout>
  );
};

export default UserJobsPage;