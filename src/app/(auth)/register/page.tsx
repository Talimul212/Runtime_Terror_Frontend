import type { Metadata } from "next";
import SignUpForm from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a SkillMatch account.",
  alternates: { canonical: "/register" },
};

export default function Page() {
  return <SignUpForm />;
}
