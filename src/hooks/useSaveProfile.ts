import { useState } from "react";
import { errorMessage, updateUser } from "@/lib/api";
import type { User } from "@/lib/types";
import { useAppDispatch } from "@/store";
import { setUser } from "@/store/authSlice";

export type SaveState =
  | { status: "idle" | "saving" | "saved" }
  | { status: "failed"; message: string };

/** Saves fields of the profile and keeps Redux the same as the backend. */
export const useSaveProfile = () => {
  const dispatch = useAppDispatch();
  const [state, setState] = useState<SaveState>({ status: "idle" });

  const save = async (fields: Partial<User>) => {
    setState({ status: "saving" });
    try {
      dispatch(setUser(await updateUser(fields)));
      setState({ status: "saved" });
    } catch (error) {
      setState({ status: "failed", message: errorMessage(error) });
    }
  };

  /** Call when the user changes something after saving. */
  const markChanged = () => setState({ status: "idle" });

  return { state, save, markChanged };
};
