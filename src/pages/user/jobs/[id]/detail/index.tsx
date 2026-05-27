import MainLayout from "@/components/layouts/MainLayout";

import DetailJobView from "@/components/views/Users/Jobs/DetailJobs";

const DetailJobPage = () => {
  return (
    <MainLayout title="Job Detail">
      <DetailJobView />
    </MainLayout>
  );
};

export default DetailJobPage;