"use client";

import { useSyncExternalStore } from "react";
import { getKidById, type Kid, type KidParent } from "@/lib/kids";

let sessionKids: Kid[] = [];
const sessionKidOverrides: Record<string, Kid> = {};
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function addSessionKid(kid: Kid) {
  sessionKids = [...sessionKids, kid];
  emit();
}

export function addParentToKid(childId: string, parent: KidParent) {
  const sessionKidIndex = sessionKids.findIndex((kid) => kid.id === childId);
  if (sessionKidIndex >= 0) {
    const kid = sessionKids[sessionKidIndex];
    sessionKids = sessionKids.map((item) =>
      item.id === childId ? { ...item, parents: [...kid.parents, parent] } : item,
    );
    emit();
    return;
  }

  const baseKid = sessionKidOverrides[childId] ?? getKidById(childId);
  if (!baseKid) {
    return;
  }

  sessionKidOverrides[childId] = {
    ...baseKid,
    parents: [...baseKid.parents, parent],
  };
  emit();
}

export function getSessionKids(): Kid[] {
  return sessionKids;
}

export function getSessionKidOverride(childId: string): Kid | undefined {
  return sessionKidOverrides[childId];
}

export function getSessionKidOverrides(): Record<string, Kid> {
  return sessionKidOverrides;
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

export function useSessionKidOverride(childId: string): Kid | undefined {
  return useSyncExternalStore(
    subscribeSessionKids,
    () => getSessionKidOverride(childId),
    () => getSessionKidOverride(childId),
  );
}
