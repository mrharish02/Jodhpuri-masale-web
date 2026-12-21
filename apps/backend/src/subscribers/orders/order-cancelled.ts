import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/framework"

import { sendOrderUpdateEmail } from "@utils/email/send-order-update"

export default async function orderCancelledHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  await sendOrderUpdateEmail(
    container,
    data.id,
    "cancelled"
  )
}

export const config: SubscriberConfig = {
  event: "order.canceled",
}