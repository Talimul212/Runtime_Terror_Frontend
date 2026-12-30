"use client";

import { useT } from "@/lib/i18n/client";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { FlagIcon } from "@heroicons/react/16/solid";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { errorMessage, sendReport } from "@/lib/api";
import { REPORT_REASONS } from "@/lib/options";
import type { ReportKind } from "@/lib/types";
import { useAppSelector } from "@/store";

interface Props {
  kind: ReportKind;
  id: string;
}

const ReportForm = ({ kind, id, onSent }: Props & { onSent: () => void }) => {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await sendReport({
        kind,
        item: id,
        reason: String(form.get("reason")),
        note: String(form.get("note")),
      });
      onSent();
    } catch (reason) {
      setError(errorMessage(reason));
      setBusy(false);
    }
  };

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="mt-5">
      <fieldset className="space-y-2">
        <legend className="field-label">{t("What is wrong?")}</legend>
        {REPORT_REASONS.map((reason) => (
          <label
            key={reason}
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border-2 border-line px-3.5 font-medium has-checked:border-brand has-checked:bg-brand-soft"
          >
            <input
              type="radio"
              name="reason"
              value={reason}
              required
              className="size-4 accent-brand"
            />
            {t(reason)}
          </label>
        ))}
      </fieldset>
      <label htmlFor="report-note" className="field-label mt-5">
        {t("Tell us more (optional)")}
      </label>
      <textarea
        id="report-note"
        name="note"
        rows={3}
        maxLength={500}
        className="field"
      />
      {error && (
        <p role="alert" className="mt-3 font-bold text-danger">
          {t(error)}
        </p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="btn btn-primary mt-5 w-full"
      >
        {busy ? t("Sending...") : t("Send report")}
      </button>
    </form>
  );
};

/** Lets a user tell the admins about a fake job, a dead link and so on. */
const ReportButton = ({ kind, id }: Props) => {
  const t = useT();
  const user = useAppSelector((state) => state.auth.user);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p role="status" className="mt-5 text-sm font-bold text-leaf">
        {t("Thank you. We will check it.")}
      </p>
    );
  }
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-muted hover:text-danger"
      >
        <FlagIcon className="size-4" aria-hidden />
        {t("Report a problem")}
      </button>
      <Dialog open={open} onClose={setOpen} className="relative z-70">
        <DialogBackdrop className="fixed inset-0 bg-night/60" />
        <div className="fixed inset-0 grid place-items-center overflow-y-auto p-4">
          <DialogPanel className="w-full max-w-md rounded-3xl bg-surface p-6 shadow-lift sm:p-7">
            <DialogTitle className="font-display text-2xl font-extrabold">
              {t(kind === "job" ? "Report this job" : "Report this course")}
            </DialogTitle>
            {user ? (
              <ReportForm kind={kind} id={id} onSent={() => setSent(true)} />
            ) : (
              <>
                <p className="mt-2 mb-5 text-muted">
                  {t(
                    "Log in first, so we know the report comes from a real person.",
                  )}
                </p>
                <Link href="/login" className="btn btn-primary w-full">
                  {t("Log in")}
                </Link>
              </>
            )}
            <button
              onClick={() => setOpen(false)}
              className="btn btn-quiet mt-2.5 w-full"
            >
              {t("Cancel")}
            </button>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default ReportButton;
