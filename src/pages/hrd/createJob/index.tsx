import MainLayout from "@/components/layouts/MainLayout";
import CreateJobView from "@/components/views/CreatedJobs";

const CreateJobPage = () => {
  return (
    <MainLayout title="Create Job">
      <CreateJobView />
    </MainLayout>
  );
};

export default CreateJobPage;