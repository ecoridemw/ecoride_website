"use client";

import { useSyncExternalStore } from "react";

// Device identity stays stable for the lifetime of the document.
const subscribe = () => () => undefined;

export const useDownloadUrl = (ios: string, android: string): string =>
  useSyncExternalStore(
    subscribe,
    () =>
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
        ? ios
        : android,
    () => android,
  );
