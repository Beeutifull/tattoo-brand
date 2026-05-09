"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocale } from "next-intl";

export const EUR_TO_RSD_RATE = 117;
export const SUPPORTED_CURRENCIES = ["RSD", "EUR"] as const;
export type Currency = (typeof SUPPORTED_CURRENCIES)[number];

const COOKIE_KEY = "currency";

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

function writeCookie(name: string, value: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=31536000; samesite=lax`;
}

type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (c: Currency) => void;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const locale = useLocale();
  const initial: Currency = locale === "en" ? "EUR" : "RSD";
  const [currency, setCurrencyState] = useState<Currency>(initial);

  useEffect(() => {
    const stored = readCookie(COOKIE_KEY) as Currency | undefined;
    if (stored && SUPPORTED_CURRENCIES.includes(stored)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrencyState(stored);
    }
  }, []);

  const setCurrency = useCallback((c: Currency) => {
    setCurrencyState(c);
    writeCookie(COOKIE_KEY, c);
  }, []);

  const value = useMemo(
    () => ({ currency, setCurrency }),
    [currency, setCurrency],
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }
  return ctx;
}

export function convertRsdToEur(rsd: number): number {
  return rsd / EUR_TO_RSD_RATE;
}
