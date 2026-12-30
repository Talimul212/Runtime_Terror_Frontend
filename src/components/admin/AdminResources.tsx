"use client";

import { PlusIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { useState } from "react";
import ConfirmDialog, { type Question } from "@/components/ui/ConfirmDialog";
import { useAdminList } from "@/hooks/useAdminList";
import { deleteItem } from "@/lib/api";
import { fieldLook } from "@/lib/look";
import type { Resource } from "@/lib/types";
import AdminList from "./AdminList";
import ItemForm from "./ItemForm";
import { AdminHeader, Badge, Done, RowButton } from "./parts";

const filters: [string, string][] = [
  ["", "All"],
  ["Free", "Free"],
  ["Paid", "Paid"],
];

const AdminResources = () => {
  const list = useAdminList<Resource>("/resources", "cost");
  /** undefined: closed. null: a new course */
  const [editing, setEditing] = useState<string | null>();
  const [question, setQuestion] = useState<Question | null>(null);
  const [done, setDone] = useState("");

  const finish = (message: string) => {
    setDone(message);
    list.reload();
  };

  return (
    <>
      <AdminHeader
        title="Courses"
        text="The skills of a course decide who gets it as a tip, and which missing skills it can fill."
      >
        <button onClick={() => setEditing(null)} className="btn btn-sun">
          <PlusIcon className="size-5" aria-hidden />
          Add a course
        </button>
      </AdminHeader>
      <Done text={done} />

      <AdminList
        list={list}
        searchLabel="Search title, platform or skill"
        filters={filters}
      >
        {(resource) => {
          const { icon: Icon, tone } = fieldLook(resource.category);
          return (
            <>
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-2xl ${tone}`}
              >
                <Icon className="size-6" aria-hidden />
              </span>
              <div className="min-w-48 flex-1">
                <p className="leading-snug font-bold wrap-anywhere">
                  {resource.title}
                </p>
                <p className="text-sm text-muted">
                  {resource.platform}, {resource.type}. Teaches{" "}
                  {resource.relatedSkills.join(", ")}
                </p>
              </div>
              <Badge tone={resource.cost === "Free" ? "green" : "yellow"}>
                {resource.cost}
              </Badge>
              <div className="flex sm:w-48 sm:justify-end">
                <Link
                  href={`/resource/${resource._id}`}
                  className="grid min-h-10 place-items-center rounded-xl px-3 text-sm font-bold text-brand hover:bg-brand-soft"
                >
                  View
                </Link>
                <RowButton onClick={() => setEditing(resource._id)}>
                  Edit
                </RowButton>
                <RowButton
                  danger
                  onClick={() =>
                    setQuestion({
                      title: `Delete "${resource.title}"?`,
                      text: "It cannot be brought back.",
                      action: "Delete course",
                      run: async () => {
                        await deleteItem("resource", resource._id);
                        finish(`"${resource.title}" is deleted.`);
                      },
                    })
                  }
                >
                  Delete
                </RowButton>
              </div>
            </>
          );
        }}
      </AdminList>

      {editing !== undefined && (
        <ItemForm
          kind="resource"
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

export default AdminResources;
