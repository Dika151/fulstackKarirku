import MainLayout from "@/components/layouts/MainLayout";
import EditJobView from "@/components/views/Jobs/EditJobs";

const EditJobPage = () => {
  return (
    <MainLayout title="Edit Job">
      <EditJobView />
    </MainLayout>
  );
};

export default EditJobPage;