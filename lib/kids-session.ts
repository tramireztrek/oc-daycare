"use client";

import { useSyncExternalStore } from "react";
import type { Kid } from "@/lib/kids";

let sessionKids: Kid[] = [];
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function addSessionKid(kid: Kid) {
  sessionKids = [...sessionKids, kid];
  emit();
}

export function getSessionKids(): Kid[] {
  return sessionKids;
}

export function subscribeSessionKids(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useSessionKids(): Kid[] {
  return useSyncExternalStore(subscribeSessionKids, getSessionKids, getSessionKids);
}
