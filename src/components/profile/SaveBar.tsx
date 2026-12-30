"use client";

import { useT } from "@/lib/i18n/client";
import type { SaveState } from "@/hooks/useSaveProfile";

interface Props {
  state: SaveState;
  label?: string;
  onSave?: () => void;
}

/** Save button with its result. Inside a form, leave out onSave. */
const SaveBar = ({ state, label, onSave }: Props) => {
  const t = useT();
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <button
        type={onSave ? "button" : "submit"}
        onClick={onSave}
        disabled={state.status === "saving"}
        className="btn btn-primary"
      >
        {state.status === "saving" ? t("Saving...") : (label ?? t("Save"))}
      </button>
      <p role="status" className="text-sm">
        {state.status === "saved" && (
          <span className="text-leaf">{t("Saved")}</span>
        )}
        {state.status === "failed" && (
          <span className="text-danger">
            {t("Not saved. {message}", { message: state.message })}
          </span>
        )}
      </p>
    </div>
  );
};

export default SaveBar;
