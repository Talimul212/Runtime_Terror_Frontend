"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useState } from "react";
import { errorMessage } from "@/lib/api";
import { useT } from "@/lib/i18n/client";

export interface Question {
  title: string;
  text: string;
  /** Text on the button, such as "Delete job" */
  action: string;
  run: () => Promise<void>;
}

/** Asks before something that cannot be undone or that others notice. */
const ConfirmDialog = ({
  question,
  onClose,
}: {
  question: Question;
  onClose: () => void;
}) => {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleYes = async () => {
    setBusy(true);
    setError("");
    try {
      await question.run();
      onClose();
    } catch (reason) {
      setError(errorMessage(reason));
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={onClose} className="relative z-70">
      <DialogBackdrop className="fixed inset-0 bg-night/60" />
      <div className="fixed inset-0 grid place-items-center overflow-y-auto p-4">
        <DialogPanel className="w-full max-w-md rounded-3xl bg-surface p-6 shadow-lift sm:p-7">
          <DialogTitle className="font-display text-2xl font-extrabold wrap-anywhere">
            {question.title}
          </DialogTitle>
          <p className="mt-2 text-muted">{question.text}</p>
          {error && (
            <p role="alert" className="mt-4 font-bold text-danger">
              {t(error)}
            </p>
          )}
          <div className="mt-6 flex flex-wrap justify-end gap-2.5">
            <button onClick={onClose} className="btn btn-quiet">
              {t("Cancel")}
            </button>
            <button
              onClick={() => void handleYes()}
              disabled={busy}
              className="btn bg-danger text-white hover:brightness-90"
            >
              {busy ? t("Please wait...") : question.action}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default ConfirmDialog;
