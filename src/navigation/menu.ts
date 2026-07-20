import { useSyncExternalStore } from 'react';

// Tiny global store so any screen or header can drive the side panel without
// threading props through navigation.
let isOpen = false; // overlay drawer (narrow / phone)

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const openMenu = () => {
  isOpen = true;
  emit();
};
export const closeMenu = () => {
  isOpen = false;
  emit();
};
export function useMenuOpen() {
  return useSyncExternalStore(subscribe, () => isOpen, () => isOpen);
}
