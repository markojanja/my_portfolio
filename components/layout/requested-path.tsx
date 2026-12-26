"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getPath = () => window.location.pathname;
const getServerPath = () => "";

export function RequestedPath() {
  const path = useSyncExternalStore(subscribe, getPath, getServerPath);
  return <span>{path}</span>;
}
