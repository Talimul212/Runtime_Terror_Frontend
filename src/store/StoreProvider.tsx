"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from ".";
import { readSavedAuth, restoreAuth } from "./authSlice";

const StoreProvider = ({ children }: { children: ReactNode }) => {
  // One store per visitor, so users never share data on the server.
  const [store] = useState(makeStore);

  useEffect(() => {
    store.dispatch(restoreAuth(readSavedAuth()));
  }, [store]);

  return <Provider store={store}>{children}</Provider>;
};

export default StoreProvider;
