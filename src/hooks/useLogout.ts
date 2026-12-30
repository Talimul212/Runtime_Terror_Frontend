import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store";
import { logout } from "@/store/authSlice";

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  return () => {
    dispatch(logout());
    router.push("/login");
  };
};
