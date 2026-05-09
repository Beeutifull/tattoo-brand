import Medusa from "@medusajs/js-sdk";

const MEDUSA_BACKEND_URL =
  process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL ?? "http://localhost:9000";
const MEDUSA_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY;

export const MEDUSA_REGION_ID =
  process.env.NEXT_PUBLIC_MEDUSA_REGION_ID ?? "";

export const isMedusaEnabled = Boolean(MEDUSA_PUBLISHABLE_KEY);

export const sdk = isMedusaEnabled
  ? new Medusa({
      baseUrl: MEDUSA_BACKEND_URL,
      publishableKey: MEDUSA_PUBLISHABLE_KEY!,
      debug: process.env.NODE_ENV === "development",
    })
  : null;
