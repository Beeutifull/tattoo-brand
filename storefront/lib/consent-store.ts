"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type ConsentState = {
  decided: boolean;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  setConsent: (next: { analytics: boolean; marketing: boolean }) => void;
  acceptAll: () => void;
  rejectAll: () => void;
  reset: () => void;
};

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      decided: false,
      necessary: true,
      analytics: false,
      marketing: false,
      setConsent: ({ analytics, marketing }) =>
        set({ decided: true, analytics, marketing }),
      acceptAll: () =>
        set({ decided: true, analytics: true, marketing: true }),
      rejectAll: () =>
        set({ decided: true, analytics: false, marketing: false }),
      reset: () =>
        set({ decided: false, analytics: false, marketing: false }),
    }),
    {
      name: "tattoo-brand-consent",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
