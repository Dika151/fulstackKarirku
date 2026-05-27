import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import useApplyJob from "./useApplyJobs";

interface Props {
  jobId: string;
}

const ApplyDialog = ({
  jobId,
}: Props) => {

  const {
    applyJob,
    loading,
  } = useApplyJob(jobId);

  return (
    <Dialog>

      {/* BUTTON OPEN MODAL */}
      <DialogTrigger asChild>
        <Button className="w-full lg:w-auto px-8 py-6 text-base rounded-2xl">
          Apply Now
        </Button>
      </DialogTrigger>

      {/* MODAL */}
      <DialogContent className="bg-zinc-900 border-zinc-800 text-white">

        <DialogHeader>
          <DialogTitle>
            Apply Job
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

          <div>
            <p className="text-sm text-zinc-400 mb-2">
              Upload your CV
            </p>

            <Input type="file" />
          </div>

          <Button
            onClick={applyJob}
            disabled={loading}
            className="w-full"
          >
            {loading
              ? "Submitting..."
              : "Submit Application"}
          </Button>

        </div>

      </DialogContent>

    </Dialog>
  );
};

export default ApplyDialog;