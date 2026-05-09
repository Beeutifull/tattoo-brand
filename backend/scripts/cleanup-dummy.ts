#!/usr/bin/env tsx
/**
 * Cleanup script — deletes all products marked as dummy/sample content.
 *
 * Usage (from backend/apps/backend/):
 *   npx tsx ../../scripts/cleanup-dummy.ts
 *
 * Or with explicit env:
 *   ADMIN_EMAIL=admin@inkline.local ADMIN_PASSWORD=supersecret123 \
 *     npx tsx ../../scripts/cleanup-dummy.ts
 *
 * Deletes any product where metadata.is_dummy === true OR
 * metadata.dummy_marker === "REMOVE_BEFORE_LAUNCH".
 */

const BACKEND_URL = process.env.MEDUSA_BACKEND_URL ?? "http://localhost:9000";
const EMAIL = process.env.ADMIN_EMAIL ?? "admin@inkline.local";
const PASSWORD = process.env.ADMIN_PASSWORD ?? "supersecret123";

async function main() {
  // 1. Authenticate
  const authRes = await fetch(`${BACKEND_URL}/auth/user/emailpass`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });
  if (!authRes.ok) {
    console.error("Auth failed:", await authRes.text());
    process.exit(1);
  }
  const { token } = (await authRes.json()) as { token: string };
  const auth = { Authorization: `Bearer ${token}` };

  // 2. List all products
  const listRes = await fetch(`${BACKEND_URL}/admin/products?limit=200`, {
    headers: auth,
  });
  if (!listRes.ok) {
    console.error("List failed:", await listRes.text());
    process.exit(1);
  }
  const { products } = (await listRes.json()) as {
    products: { id: string; title: string; metadata?: Record<string, unknown> | null }[];
  };

  // 3. Filter dummies
  const dummies = products.filter(
    (p) =>
      p.metadata?.is_dummy === true ||
      p.metadata?.dummy_marker === "REMOVE_BEFORE_LAUNCH",
  );

  if (dummies.length === 0) {
    console.log("No dummy products found. Nothing to do.");
    return;
  }

  console.log(`Found ${dummies.length} dummy product(s):`);
  for (const p of dummies) {
    console.log(`  - ${p.title} (${p.id})`);
  }

  // 4. Delete each
  let deleted = 0;
  for (const p of dummies) {
    const res = await fetch(`${BACKEND_URL}/admin/products/${p.id}`, {
      method: "DELETE",
      headers: auth,
    });
    if (res.ok) {
      deleted++;
      console.log(`  deleted: ${p.title}`);
    } else {
      console.error(`  failed: ${p.title} (${await res.text()})`);
    }
  }

  console.log(`\nDone. Deleted ${deleted}/${dummies.length} dummy products.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
