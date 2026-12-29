import { useSyncExternalStore } from "react";

/** Estado global del modal de contacto: cualquier botón de la página puede abrirlo. */

export type ContactMode = "cotizar" | "agendar";

type State = { open: boolean; mode: ContactMode; topic: string };

let state: State = { open: false, mode: "cotizar", topic: "" };
const listeners = new Set<() => void>();

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function openContact(mode: ContactMode, topic = "") {
  set({ open: true, mode, topic });
}

export function closeContact() {
  set({ open: false });
}

export function setContactMode(mode: ContactMode) {
  set({ mode });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useContactModal() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
}
