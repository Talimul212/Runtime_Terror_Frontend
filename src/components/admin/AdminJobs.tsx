"use client";

import { PlusIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useState } from "react";
import JobLogo from "@/components/listing/JobLogo";
import ConfirmDialog, { type Question } from "@/components/ui/ConfirmDialog";
import { useAdminList } from "@/hooks/useAdminList";
import { deleteItem, errorMessage, saveItem } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { Job } from "@/lib/types";
import AdminList from "./AdminList";
import ItemForm from "./ItemForm";
import { AdminHeader, Badge, Done, RowButton } from "./parts";

const filters: [string, string][] = [
  ["", "All"],
  ["own", "Our jobs"],
  ["real", "From Himalayas"],
  ["hidden", "Hidden"],
  ["ended", "Ended"],
];

const isEnded = (job: Job) =>
  Boolean(job.expiresAt && new Date(job.expiresAt) < new Date());

const AdminJobs = ({ startNew }: { startNew: boolean }) => {
  const list = useAdminList<Job>("/admin/jobs", "show");
  /** undefined: closed. null: a new job */
  const [editing, setEditing] = useState<string | null | undefined>(
    startNew ? null : undefined,
  );
  const [question, setQuestion] = useState<Question | null>(null);
  const [done, setDone] = useState("");

  const finish = (message: string) => {
    setDone(message);
    list.reload();
  };

  const toggleHidden = async ({ _id, title, hidden }: Job) => {
    try {
      await saveItem("job", _id, { hidden: !hidden });
      finish(
        hidden
          ? `"${title}" is on the website again.`
          : `"${title}" is hidden. Only admins see it.`,
      );
    } catch (reason) {
      setDone(errorMessage(reason));
    }
  };

  return (
    <>
      <AdminHeader
        title="Jobs"
        text="Jobs from Himalayas update themselves, so you can only hide them. Your own jobs you can also edit and delete."
      >
        <button onClick={() => setEditing(null)} className="btn btn-sun">
          <PlusIcon className="size-5" aria-hidden />
          Add a job
        </button>
      </AdminHeader>
      <Done text={done} />

      <AdminList
        list={list}
        searchLabel="Search title, company or skill"
        filters={filters}
      >
        {(job) => (
          <>
            <JobLogo job={job} className="size-12" />
            <div className="min-w-48 flex-1">
              <p className="leading-snug font-bold wrap-anywhere">
                {job.title}
              </p>
              <p className="text-sm text-muted">
                {job.company}, {job.location}. {job.jobType}
                {job.expiresAt && `. Until ${formatDate(job.expiresAt)}`}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {job.hidden && <Badge tone="red">Hidden</Badge>}
              {isEnded(job) && <Badge tone="grey">Ended</Badge>}
              {job.source ? (
                <Badge tone="blue">{job.source}</Badge>
              ) : job.postedBy ? (
                <Badge tone="green">From a company</Badge>
              ) : job.url ? (
                <Badge tone="green">Our job</Badge>
              ) : (
                <Badge tone="yellow">Sample</Badge>
              )}
            </div>
            <div className="flex flex-wrap sm:w-60 sm:justify-end">
              {!job.hidden && (
                <Link
                  href={`/job/${job._id}`}
                  className="grid min-h-10 place-items-center rounded-xl px-3 text-sm font-bold text-brand hover:bg-brand-soft"
                >
                  View
                </Link>
              )}
              {!job.source && (
                <RowButton onClick={() => setEditing(job._id)}>Edit</RowButton>
              )}
              <RowButton onClick={() => void toggleHidden(job)}>
                {job.hidden ? "Show" : "Hide"}
              </RowButton>
              {!job.source && (
                <RowButton
                  danger
                  onClick={() =>
                    setQuestion({
                      title: `Delete "${job.title}"?`,
                      text: "It cannot be brought back. To take it off the website for a while, hide it instead.",
                      action: "Delete job",
                      run: async () => {
                        await deleteItem("job", job._id);
                        finish(`"${job.title}" is deleted.`);
                      },
                    })
                  }
                >
                  Delete
                </RowButton>
              )}
            </div>
          </>
        )}
      </AdminList>

      {editing !== undefined && (
        <ItemForm
          kind="job"
          id={editing}
          onClose={() => setEditing(undefined)}
          onSaved={finish}
        />
      )}
      {question && (
        <ConfirmDialog question={question} onClose={() => setQuestion(null)} />
      )}
    </>
  );
};

export default AdminJobs;
