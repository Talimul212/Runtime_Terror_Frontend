"use client";

import { FlagIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import ConfirmDialog, { type Question } from "@/components/ui/ConfirmDialog";
import Notice from "@/components/ui/Notice";
import {
  deleteItem,
  errorMessage,
  getReports,
  saveItem,
  solveReports,
} from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { ReportedItem } from "@/lib/types";
import ItemForm from "./ItemForm";
import { AdminHeader, Badge, Done } from "./parts";

const AdminReports = () => {
  const [items, setItems] = useState<ReportedItem[] | null>(null);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [editing, setEditing] = useState<ReportedItem | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);

  const load = useCallback(
    () =>
      getReports()
        .then(setItems)
        .catch((reason) => setError(errorMessage(reason))),
    [],
  );
  useEffect(() => {
    void load();
  }, [load]);

  const finish = async (item: ReportedItem, message: string) => {
    await solveReports(item._id);
    setDone(message);
    await load();
  };

  const askRemove = (item: ReportedItem) =>
    setQuestion(
      item.kind === "job"
        ? {
            title: `Hide "${item.title}"?`,
            text: "Visitors no longer see it. You can show it again in the list of jobs.",
            action: "Hide job",
            run: async () => {
              await saveItem("job", item._id, { hidden: true });
              await finish(item, `"${item.title}" is hidden.`);
            },
          }
        : {
            title: `Delete "${item.title}"?`,
            text: "It cannot be brought back.",
            action: "Delete course",
            run: async () => {
              await deleteItem("resource", item._id);
              await finish(item, `"${item.title}" is deleted.`);
            },
          },
    );

  const handleSolved = async (item: ReportedItem) => {
    try {
      await finish(item, `The reports about "${item.title}" are closed.`);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  };

  return (
    <>
      <AdminHeader
        title="Reports"
        text="Users say that something is wrong here. Check it, then hide it, correct it or close the report."
      />
      <Done text={done} />
      {error ? (
        <Notice title="Something went wrong">{error}</Notice>
      ) : !items ? (
        <div
          role="status"
          aria-label="Loading"
          className="h-64 animate-pulse rounded-3xl bg-line/60"
        />
      ) : items.length === 0 ? (
        <Notice title="No open reports">
          New reports about jobs and courses appear here.
        </Notice>
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {items.map((item) => (
            <li key={item._id} className="panel flex flex-col rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-coral-soft text-coral">
                  <FlagIcon className="size-6" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl leading-snug wrap-anywhere">
                    {item.title}
                  </h2>
                  <p className="text-sm text-muted">
                    {item.kind === "job" ? "Job" : "Course"} from {item.from}.
                    Last report {formatDate(item.lastAt)}
                  </p>
                </div>
                <Badge tone="red">
                  {item.reports.length}{" "}
                  {item.reports.length === 1 ? "report" : "reports"}
                </Badge>
              </div>
              <ul className="my-5 max-h-60 space-y-2.5 overflow-y-auto">
                {item.reports.map(({ reason, note }, index) => (
                  <li key={index} className="rounded-xl bg-canvas px-4 py-3">
                    <p className="font-bold">{reason}</p>
                    {note && (
                      <p className="wrap-anywhere whitespace-pre-line text-muted">
                        {note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2.5">
                {item.hidden ? (
                  <Badge tone="grey">Already hidden</Badge>
                ) : (
                  <>
                    <button
                      onClick={() => askRemove(item)}
                      className="btn btn-primary"
                    >
                      {item.kind === "job" ? "Hide job" : "Delete course"}
                    </button>
                    <Link
                      href={`/${item.kind}/${item._id}`}
                      className="btn btn-quiet"
                    >
                      View
                    </Link>
                  </>
                )}
                {!item.source && (
                  <button
                    onClick={() => setEditing(item)}
                    className="btn btn-quiet"
                  >
                    Edit
                  </button>
                )}
                <button
                  onClick={() => void handleSolved(item)}
                  className="btn btn-quiet"
                >
                  Close report
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {editing && (
        <ItemForm
          kind={editing.kind}
          id={editing._id}
          onClose={() => setEditing(null)}
          onSaved={(message) => {
            setDone(message);
            void load();
          }}
        />
      )}
      {question && (
        <ConfirmDialog question={question} onClose={() => setQuestion(null)} />
      )}
    </>
  );
};

export default AdminReports;
