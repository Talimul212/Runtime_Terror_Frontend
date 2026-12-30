"use client";

import { useT } from "@/lib/i18n/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type FormEvent } from "react";
import { TextField } from "@/components/ui/fields";
import { homePath } from "@/lib/roles";
import { useAppDispatch, useAppSelector } from "@/store";
import { loginUser } from "@/store/authSlice";
import AuthShell from "./AuthShell";

const LoginForm = () => {
  const t = useT();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error, user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (user) router.push(homePath(user));
  }, [user, router]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    dispatch(
      loginUser({
        email: String(form.get("email")),
        password: String(form.get("password")),
      }),
    );
  };

  return (
    <AuthShell
      title={t("Log in")}
      text={t("Welcome back. Your matches are waiting.")}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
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
          autoComplete="current-password"
          required
        />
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
          {loading ? t("Logging in...") : t("Log in")}
        </button>
      </form>
      <p className="mt-6 text-muted">
        {t("New here?")}{" "}
        <Link href="/register" className="link">
          {t("Create an account")}
        </Link>
      </p>
    </AuthShell>
  );
};

export default LoginForm;
