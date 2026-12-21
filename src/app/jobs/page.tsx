import JobExplorer from "@/features/jobs/components/JobExplorer";
import { getJobs } from "@/features/jobs/job.service";

export default async function JobsPage() {
    const jobs = await getJobs();

    return <JobExplorer jobs={jobs} />;
}