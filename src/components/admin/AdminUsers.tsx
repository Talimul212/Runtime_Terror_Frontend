"use client";

import { useState } from "react";
import Avatar from "@/components/ui/Avatar";
import ConfirmDialog, { type Question } from "@/components/ui/ConfirmDialog";
import { useAdminList } from "@/hooks/useAdminList";
import { deleteUser, setUserRole } from "@/lib/api";
import { formatDate } from "@/lib/format";
import type { AdminUser } from "@/lib/types";
import { useAppSelector } from "@/store";
import AdminList from "./AdminList";
import { AdminHeader, Badge, Done, RowButton } from "./parts";

const filters: [string, string][] = [
  ["", "Everyone"],
  ["user", "Applicants"],
  ["company", "Companies"],
  ["admin", "Admins"],
];

const AdminUsers = () => {
  const myId = useAppSelector((state) => state.auth.user?._id);
  const list = useAdminList<AdminUser>("/admin/users", "role");
  const [question, setQuestion] = useState<Question | null>(null);
  const [done, setDone] = useState("");

  const finish = (message: string) => {
    setDone(message);
    list.reload();
  };

  const askRole = ({ _id, fullName, role }: AdminUser) =>
    setQuestion(
      role === "admin"
        ? {
            title: `Take the admin role from ${fullName}?`,
            text: "The account stays, but it can no longer open the admin panel.",
            action: "Remove admin",
            run: async () => {
              await setUserRole(_id, "user");
              finish(`${fullName} is a normal user now.`);
            },
          }
        : {
            title: `Make ${fullName} an admin?`,
            text: "An admin can change jobs and courses, see all users and delete accounts.",
            action: "Make admin",
            run: async () => {
              await setUserRole(_id, "admin");
              finish(`${fullName} is an admin now.`);
            },
          },
    );

  const askDelete = ({ _id, fullName, role }: AdminUser) =>
    setQuestion({
      title: `Delete the account of ${fullName}?`,
      text:
        role === "company"
          ? "All jobs of this company are deleted too. They cannot be brought back."
          : "The profile, CV text and roadmap are deleted too. They cannot be brought back.",
      action: "Delete account",
      run: async () => {
        await deleteUser(_id);
        finish(`The account of ${fullName} is deleted.`);
      },
    });

  return (
    <>
      <AdminHeader
        title="Users"
        text="CV texts and phone numbers are private, so they are not shown here."
      />
      <Done text={done} />

      <AdminList
        list={list}
        searchLabel="Search name or email"
        filters={filters}
      >
        {(user) => (
          <>
            <Avatar name={user.fullName} className="size-12 rounded-full" />
            <div className="min-w-48 flex-1">
              <p className="leading-snug font-bold wrap-anywhere">
                {user.fullName}{" "}
                {user.role === "admin" && <Badge tone="blue">Admin</Badge>}
                {user.role === "company" && <Badge tone="green">Company</Badge>}
              </p>
              <p className="text-sm wrap-anywhere text-muted">{user.email}</p>
            </div>
            <p className="text-sm text-muted sm:w-56">
              {user.role === "company"
                ? user.companyName || "No company name"
                : [user.careerTrack, user.experienceLevel]
                    .filter(Boolean)
                    .join(", ") || "No track yet"}
              <br />
              {user.role === "company"
                ? "Joined"
                : `${user.skills?.length ?? 0} skills, joined`}{" "}
              {formatDate(user.createdAt)}
            </p>
            <div className="flex sm:w-52 sm:justify-end">
              {user._id === myId ? (
                <span className="px-3 text-sm font-bold text-muted">You</span>
              ) : (
                <>
                  <RowButton onClick={() => askRole(user)}>
                    {user.role === "admin" ? "Remove admin" : "Make admin"}
                  </RowButton>
                  {user.role !== "admin" && (
                    <RowButton danger onClick={() => askDelete(user)}>
                      Delete
                    </RowButton>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </AdminList>
      {question && (
        <ConfirmDialog question={question} onClose={() => setQuestion(null)} />
      )}
    </>
  );
};

export default AdminUsers;
