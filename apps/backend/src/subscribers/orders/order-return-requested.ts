import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/framework"

import { sendOrderUpdateEmail } from "@utils/email/send-order-update"

type EventData = {
  order_id: string
  return_id: string
}

export default async function returnRequestedHandler({
  event: { data },
  container,
}: SubscriberArgs<EventData>) {
  await sendOrderUpdateEmail(
    container,
    data.order_id,
    "return_requested"
  )
}

export const config: SubscriberConfig = {
  event: "order.return_requested",
}