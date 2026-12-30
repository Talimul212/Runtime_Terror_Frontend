"use client";

import { useT } from "@/lib/i18n/client";

const SUGGESTIONS = [
  "Frontend Developer",
  "Backend Developer",
  "Data Analyst",
  "Graphic Designer",
  "Digital Marketer",
  "Virtual Assistant",
];

interface Props {
  value: string;
  onChange: (value: string) => void;
}

/** Any role can be typed; the buttons are only a faster way. */
const RoleField = ({ value, onChange }: Props) => {
  const t = useT();
  return (
    <div>
      <label htmlFor="role" className="field-label">
        {t("The job you want")}
      </label>
      <input
        id="role"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        minLength={2}
        maxLength={80}
        placeholder={t("For example: Junior QA Tester")}
        className="field"
        required
      />
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {SUGGESTIONS.map((role) => (
          <button
            key={role}
            type="button"
            onClick={() => onChange(role)}
            aria-pressed={value === role}
            className="min-h-9 rounded-lg bg-canvas px-3 text-sm font-medium transition-colors hover:bg-brand-soft hover:text-brand aria-pressed:bg-brand aria-pressed:text-white"
          >
            {role}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RoleField;
