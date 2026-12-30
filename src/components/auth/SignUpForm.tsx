"use client";

import { useT } from "@/lib/i18n/client";
import {
  BuildingOffice2Icon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/solid";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { SelectField, TextField } from "@/components/ui/fields";
import { CAREER_TRACKS, EXPERIENCE_LEVELS } from "@/lib/options";
import { homePath } from "@/lib/roles";
import { useAppDispatch, useAppSelector } from "@/store";
import { signupUser } from "@/store/authSlice";
import AuthShell from "./AuthShell";

const SignUpForm = () => {
  const t = useT();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [role, setRole] = useState<"user" | "company">("user");
  const { loading, error, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (user) router.push(homePath(user));
  }, [user, router]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "");
    dispatch(
      signupUser({
        fullName: value("fullName"),
        email: value("email"),
        password: value("password"),
        role,
        ...(role === "company"
          ? { companyName: value("companyName") }
          : {
              education: value("education"),
              experienceLevel: value("experienceLevel"),
              careerTrack: value("careerTrack"),
            }),
      }),
    );
  };

  return (
    <AuthShell
      title={t("Create your account")}
      text={t(
        role === "company"
          ? "It is free. You can post your first job in the next step."
          : "It is free. You can add your skills in the next step.",
      )}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset>
          <legend className="field-label">
            {t("What do you want to do?")}
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                ["user", "Find a job", MagnifyingGlassIcon],
                ["company", "Hire people", BuildingOffice2Icon],
              ] as const
            ).map(([value, name, Icon]) => (
              <label
                key={value}
                className="flex min-h-13 cursor-pointer items-center gap-3 rounded-2xl border-2 border-line px-4 font-bold transition-colors has-checked:border-brand has-checked:bg-brand-soft has-checked:text-brand-strong has-focus-visible:outline-2"
              >
                <input
                  type="radio"
                  name="role"
                  value={value}
                  checked={role === value}
                  onChange={() => setRole(value)}
                  className="sr-only"
                />
                <Icon className="size-5" aria-hidden />
                {t(name)}
              </label>
            ))}
          </div>
        </fieldset>
        <TextField
          label={t("Full name")}
          name="fullName"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          required
        />
        <TextField
          label={t("Email")}
          name="email"
          type="email"
          autoComplete="email"
          required
        />
        <TextField
          label={t("Password")}
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          hint={t("At least 8 characters")}
          required
        />
        {role === "company" ? (
          <TextField
            label={t("Company name")}
            name="companyName"
            autoComplete="organization"
            minLength={2}
            maxLength={120}
            required
          />
        ) : (
          <>
            <TextField
              label={t("Education or department")}
              name="education"
              placeholder={t("For example: BSc in CSE")}
              maxLength={120}
              required
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <SelectField
                label={t("Experience level")}
                name="experienceLevel"
                options={EXPERIENCE_LEVELS}
                defaultValue=""
                required
              />
              <SelectField
                label={t("Career track")}
                name="careerTrack"
                options={CAREER_TRACKS}
                defaultValue=""
                required
              />
            </div>
          </>
        )}
        {error && (
          <p role="alert" className="text-sm text-danger">
            {t(error)}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? t("Creating your account...") : t("Sign up")}
        </button>
      </form>
      <p className="mt-6 text-muted">
        {t("Already have an account?")}{" "}
        <Link href="/login" className="link">
          {t("Log in")}
        </Link>
      </p>
    </AuthShell>
  );
};

export default SignUpForm;
