import MainLayout from "@/components/layouts/MainLayout";
import JobsView from "@/components/views/Jobs";

const JobsPage = () => {
  return (
    <MainLayout title="Manage Jobs">
      <JobsView />
    </MainLayout>
  );
};

export default JobsPage;