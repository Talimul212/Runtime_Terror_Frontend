"use client";

import { PlusIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useState } from "react";
import AdminList from "@/components/admin/AdminList";
import ItemForm from "@/components/admin/ItemForm";
import { AdminHeader, Badge, Done, RowButton } from "@/components/admin/parts";
import JobLogo from "@/components/listing/JobLogo";
import ConfirmDialog, { type Question } from "@/components/ui/ConfirmDialog";
import { useAdminList } from "@/hooks/useAdminList";
import { deleteItem } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/client";
import type { Job } from "@/lib/types";
import { useAppSelector } from "@/store";

const filters: [string, string][] = [
  ["", "All"],
  ["ended", "Ended"],
  ["hidden", "Hidden"],
];

/** The jobs of the logged-in company: add, change and delete. */
const CompanyJobs = () => {
  const t = useT();
  const company = useAppSelector((state) => state.auth.user?.companyName);
  const list = useAdminList<Job>("/jobs/mine", "show");
  /** undefined: closed. null: a new job */
  const [editing, setEditing] = useState<string | null>();
  const [question, setQuestion] = useState<Question | null>(null);
  const [done, setDone] = useState("");

  const finish = (message: string) => {
    setDone(message);
    list.reload();
  };

  const askDelete = ({ _id, title }: Job) =>
    setQuestion({
      title: t('Delete "{title}"?', { title }),
      text: t("It cannot be brought back."),
      action: t("Delete job"),
      run: async () => {
        await deleteItem("job", _id);
        finish(t('"{title}" is deleted.', { title }));
      },
    });

  return (
    <>
      <AdminHeader
        title={company || t("Our jobs")}
        text={t(
          "Post your open jobs here. Applicants see them at once and apply through your link.",
        )}
      >
        <button onClick={() => setEditing(null)} className="btn btn-sun">
          <PlusIcon className="size-5" aria-hidden />
          {t("Post a job")}
        </button>
      </AdminHeader>
      <Done text={done} />

      <AdminList
        list={list}
        searchLabel={t("Search title or skill")}
        filters={filters}
        empty={t("No jobs here yet")}
      >
        {(job) => (
          <>
            <JobLogo job={job} className="size-12" />
            <div className="min-w-48 flex-1">
              <p className="leading-snug font-bold wrap-anywhere">
                {job.title}
              </p>
              <p className="text-sm text-muted">
                {job.location} · {t(job.jobType)}
                {job.expiresAt &&
                  ` · ${t("Until {date}", { date: formatDate(job.expiresAt) })}`}
              </p>
            </div>
            {job.hidden ? (
              <Badge tone="red">{t("Hidden by an admin")}</Badge>
            ) : job.expiresAt && new Date(job.expiresAt) < new Date() ? (
              <Badge tone="grey">{t("Ended")}</Badge>
            ) : (
              <Badge tone="green">{t("On the website")}</Badge>
            )}
            <div className="flex flex-wrap sm:w-52 sm:justify-end">
              {!job.hidden && (
                <Link
                  href={`/job/${job._id}`}
                  className="grid min-h-10 place-items-center rounded-xl px-3 text-sm font-bold text-brand hover:bg-brand-soft"
                >
                  {t("View")}
                </Link>
              )}
              <RowButton onClick={() => setEditing(job._id)}>
                {t("Edit")}
              </RowButton>
              <RowButton danger onClick={() => askDelete(job)}>
                {t("Delete")}
              </RowButton>
            </div>
          </>
        )}
      </AdminList>

      {editing !== undefined && (
        <ItemForm
          kind="job"
          id={editing}
          company={company ?? ""}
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

export default CompanyJobs;
