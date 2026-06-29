"use client";

import { useSyncExternalStore } from "react";

function subscribeToMedia(query: string, callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getMediaSnapshot(query: string): boolean {
  return window.matchMedia(query).matches;
}

function getServerMediaSnapshot(): boolean {
  return false;
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (callback) => subscribeToMedia(query, callback),
    () => getMediaSnapshot(query),
    getServerMediaSnapshot
  );
}

export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 767px)");
}
