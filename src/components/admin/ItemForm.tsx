"use client";

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useEffect, useState, type FormEvent } from "react";
import { SelectField, TextField } from "@/components/ui/fields";
import {
  errorMessage,
  getAdminJob,
  getAdminResource,
  getMyJob,
  saveItem,
} from "@/lib/api";
import { useT } from "@/lib/i18n/client";
import { FIELDS } from "@/lib/look";
import {
  COST_TYPES,
  EXPERIENCE_LEVELS,
  JOB_TYPES,
  LANGUAGES,
  RESOURCE_TYPES,
  WORK_MODES,
} from "@/lib/options";
import type { Job, ReportKind, Resource } from "@/lib/types";

/** Fields that may stay empty. */
const OPTIONAL = {
  job: ["description", "category", "url", "expiresAt"],
  resource: ["description", "category", "author", "minutes", "image"],
};

const toList = (text: string) => [
  ...new Set(
    text
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  ),
];

/** The fields as the backend wants them. */
const readForm = (form: HTMLFormElement, kind: ReportKind, isNew: boolean) => {
  const { skills, ...texts } = Object.fromEntries(
    [...new FormData(form)].map(([key, value]) => [key, String(value).trim()]),
  );
  const fields: Record<string, unknown> = { ...texts };
  for (const key of OPTIONAL[kind]) {
    // null empties a field that had a value before.
    if (!fields[key]) fields[key] = isNew ? undefined : null;
  }
  fields[kind === "job" ? "requiredSkills" : "relatedSkills"] = toList(
    skills ?? "",
  );
  return fields;
};

const CategoryField = ({ value }: { value?: string }) => {
  const t = useT();
  return (
    <>
      <TextField
        label={t("Field")}
        name="category"
        list="fields"
        defaultValue={value}
        maxLength={150}
        hint={t("Decides for whom it is a match")}
      />
      <datalist id="fields">
        {FIELDS.map((field) => (
          <option key={field} value={field} />
        ))}
      </datalist>
    </>
  );
};

const SkillsField = ({ label, value }: { label: string; value?: string[] }) => {
  const t = useT();
  return (
    <TextField
      label={label}
      name="skills"
      defaultValue={value?.join(", ")}
      required
      // At least one letter, not only commas
      pattern=".*[^,\s].*"
      placeholder="React, CSS, Communication"
      hint={t("Put a comma between skills")}
    />
  );
};

const Description = ({ value }: { value?: string }) => {
  const t = useT();
  return (
    <div>
      <label htmlFor="description" className="field-label">
        {t("Description")}
      </label>
      <textarea
        id="description"
        name="description"
        rows={7}
        maxLength={5000}
        defaultValue={value}
        className="field"
      />
    </div>
  );
};

const pair = "grid gap-5 sm:grid-cols-2";

/** `company`: the name of the logged-in company. An admin has none. */
const JobFields = ({ job, company }: { job?: Job; company?: string }) => {
  const t = useT();
  return (
    <>
      <TextField
        label={t("Job title")}
        name="title"
        defaultValue={job?.title}
        maxLength={150}
        required
      />
      <div className={pair}>
        <TextField
          label={t("Company")}
          name="company"
          defaultValue={job?.company ?? company}
          maxLength={150}
          required
        />
        <TextField
          label={t("Location")}
          name="location"
          defaultValue={job?.location}
          maxLength={150}
          placeholder="Dhaka"
          required
        />
        <SelectField
          label={t("Job type")}
          name="jobType"
          options={JOB_TYPES}
          defaultValue={job?.jobType ?? ""}
          required
        />
        <SelectField
          label={t("Work mode")}
          name="workMode"
          options={WORK_MODES}
          defaultValue={job?.workMode ?? ""}
          required
        />
        <SelectField
          label={t("Experience level")}
          name="experienceLevel"
          options={EXPERIENCE_LEVELS}
          defaultValue={job?.experienceLevel ?? ""}
          required
        />
        <CategoryField value={job?.category} />
      </div>
      <SkillsField
        label={t("Skills the job asks for")}
        value={job?.requiredSkills}
      />
      <TextField
        label={t("Link to apply")}
        name="url"
        type="url"
        defaultValue={job?.url}
        placeholder="https://"
        // An old sample job may stay without a link.
        required={!job || company !== undefined}
        hint={t(
          company === undefined
            ? "A job without a link is shown as a sample"
            : "The page on your website where people can apply",
        )}
      />
      <TextField
        label={t("Last day to apply")}
        name="expiresAt"
        type="date"
        defaultValue={job?.expiresAt?.slice(0, 10)}
        hint={t("Leave empty if there is no last day")}
      />
      <Description value={job?.description} />
    </>
  );
};

const ResourceFields = ({ resource }: { resource?: Resource }) => {
  const t = useT();
  return (
    <>
      <TextField
        label={t("Title")}
        name="title"
        defaultValue={resource?.title}
        maxLength={150}
        required
      />
      <TextField
        label={t("Link")}
        name="url"
        type="url"
        defaultValue={resource?.url}
        placeholder="https://"
        required
      />
      <div className={pair}>
        <TextField
          label={t("Platform")}
          name="platform"
          defaultValue={resource?.platform}
          maxLength={150}
          placeholder="YouTube"
          required
        />
        <CategoryField value={resource?.category} />
        <SelectField
          label={t("Type")}
          name="type"
          options={RESOURCE_TYPES}
          defaultValue={resource?.type ?? ""}
          required
        />
        <SelectField
          label={t("Cost")}
          name="cost"
          options={COST_TYPES}
          defaultValue={resource?.cost ?? ""}
          required
        />
        <SelectField
          label={t("Language")}
          name="language"
          options={LANGUAGES}
          defaultValue={resource?.language ?? "English"}
          required
        />
        <TextField
          label={t("Length in minutes")}
          name="minutes"
          type="number"
          min={1}
          max={100000}
          defaultValue={resource?.minutes}
        />
        <TextField
          label={t("Made by")}
          name="author"
          defaultValue={resource?.author}
          maxLength={150}
          placeholder="Name of the channel"
        />
        <TextField
          label={t("Link to a cover picture")}
          name="image"
          type="url"
          pattern="https://.*"
          defaultValue={resource?.image}
          placeholder="https://"
          hint={t("Not needed for a YouTube video")}
        />
      </div>
      <SkillsField
        label={t("Skills it teaches")}
        value={resource?.relatedSkills}
      />
      <Description value={resource?.description} />
    </>
  );
};

type Item =
  { kind: "job"; value?: Job } | { kind: "resource"; value?: Resource };

interface Props {
  kind: ReportKind;
  /** null: a new job or course */
  id: string | null;
  /** Only for a company: its name. It gets only its own jobs. */
  company?: string;
  onClose: () => void;
  onSaved: (message: string) => void;
}

/** Adds or changes a job or a course, in a panel at the right side. */
const ItemForm = ({ kind, id, company, onClose, onSaved }: Props) => {
  const t = useT();
  const isCompany = company !== undefined;
  const [item, setItem] = useState<Item | null>(id ? null : { kind });
  const [changed, setChanged] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const name = kind === "job" ? "job" : "course";

  useEffect(() => {
    if (!id) return;
    let active = true;
    const load = async (): Promise<Item> =>
      kind === "job"
        ? { kind, value: await (isCompany ? getMyJob : getAdminJob)(id) }
        : { kind, value: await getAdminResource(id) };
    load()
      .then((loaded) => active && setItem(loaded))
      .catch((reason) => active && setError(errorMessage(reason)));
    return () => {
      active = false;
    };
  }, [kind, id, isCompany]);

  const handleClose = () => {
    if (!changed || window.confirm(t("Close without saving your changes?"))) {
      onClose();
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await saveItem(kind, id, readForm(e.currentTarget, kind, !id));
      onSaved(t(`The ${name} is saved.`));
      onClose();
    } catch (reason) {
      setError(errorMessage(reason));
      setBusy(false);
    }
  };

  return (
    <Dialog open onClose={handleClose} className="relative z-60">
      <DialogBackdrop className="fixed inset-0 bg-night/60" />
      <DialogPanel className="fixed inset-y-0 right-0 flex w-full max-w-2xl flex-col bg-surface shadow-lift">
        <div className="flex items-center justify-between bg-night py-3 pr-3 pl-6 text-white">
          <DialogTitle className="font-display text-2xl font-extrabold">
            {t(id ? `Edit ${name}` : `New ${name}`)}
          </DialogTitle>
          <button
            onClick={handleClose}
            aria-label={t("Close")}
            className="grid size-11 place-items-center rounded-xl hover:bg-white/10"
          >
            <XMarkIcon className="size-6" />
          </button>
        </div>
        <form
          onSubmit={(e) => void handleSubmit(e)}
          onChange={() => setChanged(true)}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 space-y-5 overflow-y-auto p-6">
            {!item ? (
              !error && <p className="text-muted">{t("Loading...")}</p>
            ) : item.kind === "job" ? (
              <JobFields job={item.value} company={company} />
            ) : (
              <ResourceFields resource={item.value} />
            )}
          </div>
          <div className="border-t border-line p-4 sm:px-6">
            {error && (
              <p role="alert" className="mb-3 font-bold text-danger">
                {t(error)}
              </p>
            )}
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={handleClose}
                className="btn btn-quiet"
              >
                {t("Cancel")}
              </button>
              <button
                type="submit"
                disabled={busy || !item}
                className="btn btn-primary"
              >
                {t(busy ? "Saving..." : id ? "Save changes" : `Add ${name}`)}
              </button>
            </div>
          </div>
        </form>
      </DialogPanel>
    </Dialog>
  );
};

export default ItemForm;
