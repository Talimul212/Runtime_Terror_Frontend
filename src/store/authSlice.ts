import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import * as api from "@/lib/api";
import type { AuthResponse, User } from "@/lib/types";

interface AuthState {
  user: User | null;
  token: string | null;
  /** false until the saved login has been read from localStorage */
  ready: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  ready: false,
  loading: false,
  error: null,
};

/** Browser only: the server has no localStorage. */
export const readSavedAuth = (): Pick<AuthState, "user" | "token"> => {
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return token && user ? { token, user } : { token: null, user: null };
  } catch {
    return { token: null, user: null };
  }
};

const saveAuth = ({ user, token }: AuthResponse) => {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

export const signupUser = createAsyncThunk<
  AuthResponse,
  Parameters<typeof api.registerUser>[0],
  { rejectValue: string }
>("auth/signupUser", async (form, { rejectWithValue }) => {
  try {
    return await api.registerUser(form);
  } catch (error) {
    return rejectWithValue(api.errorMessage(error));
  }
});

export const loginUser = createAsyncThunk<
  AuthResponse,
  Parameters<typeof api.loginUser>[0],
  { rejectValue: string }
>("auth/loginUser", async (form, { rejectWithValue }) => {
  try {
    return await api.loginUser(form);
  } catch (error) {
    return rejectWithValue(api.errorMessage(error));
  }
});

const started = (state: AuthState) => {
  state.loading = true;
  state.error = null;
};
const succeeded = (state: AuthState, action: PayloadAction<AuthResponse>) => {
  state.loading = false;
  state.user = action.payload.user;
  state.token = action.payload.token;
  saveAuth(action.payload);
};
const failed = (
  state: AuthState,
  action: PayloadAction<string | undefined>,
) => {
  state.loading = false;
  state.error = action.payload ?? "Something went wrong";
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    restoreAuth: (
      state,
      action: PayloadAction<Pick<AuthState, "user" | "token">>,
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.ready = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, started)
      .addCase(signupUser.fulfilled, succeeded)
      .addCase(signupUser.rejected, failed)
      .addCase(loginUser.pending, started)
      .addCase(loginUser.fulfilled, succeeded)
      .addCase(loginUser.rejected, failed);
  },
});

export const { restoreAuth, logout, setUser } = authSlice.actions;
export default authSlice.reducer;
