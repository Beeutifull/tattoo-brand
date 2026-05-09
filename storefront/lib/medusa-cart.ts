"use client";

import { sdk, MEDUSA_REGION_ID, isMedusaEnabled } from "@/lib/medusa";

export type CheckoutAddress = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  postcode: string;
  city: string;
};

export type CheckoutInput = {
  items: { variantId: string; quantity: number }[];
  address: CheckoutAddress;
  /** Shipping option name as set in Medusa (e.g. "BexExpress") */
  courierName: string;
  note?: string;
};

const ADDRESS_COUNTRY = "rs";

function toMedusaAddress(a: CheckoutAddress) {
  return {
    first_name: a.firstName,
    last_name: a.lastName,
    address_1: a.address1,
    city: a.city,
    postal_code: a.postcode,
    country_code: ADDRESS_COUNTRY,
    phone: a.phone,
  };
}

export async function placeOrder(input: CheckoutInput): Promise<{
  orderId: string;
  displayId: number | string;
}> {
  if (!sdk || !isMedusaEnabled) {
    throw new Error("Medusa is not configured. Set NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY.");
  }
  if (!MEDUSA_REGION_ID) {
    throw new Error("NEXT_PUBLIC_MEDUSA_REGION_ID is required for checkout.");
  }

  // 1. Create cart
  const { cart: created } = await sdk.store.cart.create({
    region_id: MEDUSA_REGION_ID,
    email: input.address.email,
  });
  let cart = created;

  // 2. Add line items
  for (const item of input.items) {
    const result = await sdk.store.cart.createLineItem(cart.id, {
      variant_id: item.variantId,
      quantity: item.quantity,
    });
    cart = result.cart;
  }

  // 3. Set address + email
  const address = toMedusaAddress(input.address);
  const updated = await sdk.store.cart.update(cart.id, {
    email: input.address.email,
    shipping_address: address,
    billing_address: address,
  });
  cart = updated.cart;

  // 4. Find matching shipping option
  const { shipping_options } = await sdk.store.fulfillment.listCartOptions({
    cart_id: cart.id,
  });
  const option = shipping_options.find(
    (o: { name: string }) => o.name.toLowerCase() === input.courierName.toLowerCase(),
  );
  if (!option) {
    throw new Error(
      `Shipping option "${input.courierName}" not available for this cart. Found: ${shipping_options
        .map((o: { name: string }) => o.name)
        .join(", ")}`,
    );
  }

  const withShipping = await sdk.store.cart.addShippingMethod(cart.id, {
    option_id: option.id,
  });
  cart = withShipping.cart;

  // 5. Initiate manual payment session
  const { payment_providers } = await sdk.store.payment.listPaymentProviders({
    region_id: cart.region_id || MEDUSA_REGION_ID,
  });
  const manual = payment_providers.find((p: { id: string }) => p.id === "pp_system_default");
  if (!manual) {
    throw new Error("Manual payment provider (pp_system_default) not configured for this region.");
  }

  await sdk.store.payment.initiatePaymentSession(cart, {
    provider_id: manual.id,
  });

  // 6. Complete cart → order
  const completed = await sdk.store.cart.complete(cart.id);
  if (completed.type !== "order") {
    const errMsg =
      "error" in completed
        ? (completed as { error?: { message?: string } }).error?.message
        : "Unknown error";
    throw new Error(`Order creation failed: ${errMsg}`);
  }

  // Save note as order metadata via store API would require additional endpoint;
  // for now we drop the note locally if not supported by the customer-facing order endpoint.
  // (Admin can add note from admin panel.)

  return {
    orderId: completed.order.id,
    displayId: completed.order.display_id ?? completed.order.id,
  };
}

export async function fetchOrder(orderId: string) {
  if (!sdk) return null;
  try {
    const { order } = await sdk.store.order.retrieve(orderId, {
      fields:
        "id,display_id,email,total,item_total,shipping_total,currency_code,*items,*shipping_address,*billing_address,*shipping_methods,created_at,status,payment_status,fulfillment_status",
    });
    return order;
  } catch {
    return null;
  }
}
