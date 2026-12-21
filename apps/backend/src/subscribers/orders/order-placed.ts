// import type {
//   SubscriberArgs,
//   SubscriberConfig,
// } from "@medusajs/framework"

// import { sendOrderUpdateEmail } from "@utils/email/send-order-update"

// export default async function orderPlacedHandler({
//   event: { data },
//   container,
// }: SubscriberArgs<{ id: string }>) {
//   await sendOrderUpdateEmail(
//     container,
//     data.id,
//     "placed"
//   )
// }

// export const config: SubscriberConfig = {
//   event: "order.placed",
// }

import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/framework"

import { sendOrderUpdateEmail } from "../../utils/email/send-order-update"

export default async function orderPlacedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  console.log("[ORDER EMAIL] Subscriber triggered")
  console.log("[ORDER EMAIL] Event data:", data)

  try {
    await sendOrderUpdateEmail(container, data.id, "placed")
    console.log("[ORDER EMAIL] Handler completed")
  } catch (error) {
    console.error("[ORDER EMAIL] Failed:", error)
    throw error
  }
}

export const config: SubscriberConfig = {
  event: "order.placed",
}