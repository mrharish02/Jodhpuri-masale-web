
import { render } from "@react-email/render"
import {
  Modules,
  ContainerRegistrationKeys,
} from "@medusajs/framework/utils"

import OrderUpdateEmail from "../../emails/orders/order-update"

type OrderEmailEvent =
  | "placed"
  | "cancelled"
  | "fulfillment_created"
  | "fulfillment_cancelled"
  | "return_requested"
  | "return_received"

type OrderRecord = {
  id: string
  display_id?: number
  email?: string
  total?: number
  currency_code?: string
  customer?: {
    first_name?: string
    last_name?: string
  }
  items?: Array<{
    id: string
    title?: string
    variant_title?: string
    quantity?: number
    unit_price?: number
    total?: number
  }>
}

const emailContent: Record<
  OrderEmailEvent,
  { subject: string; heading: string; message: string }
> = {
  placed: {
    subject: "Order confirmed",
    heading: "Thank you for your order!",
    message:
      "We've received your order and are getting it ready. We'll keep you updated as it progresses.",
  },
  cancelled: {
    subject: "Order cancelled",
    heading: "Your order has been cancelled",
    message:
      "Your order has been cancelled. If you have any questions regarding this cancellation, please contact our support team.",
  },
  fulfillment_created: {
    subject: "Your order is being prepared",
    heading: "We're preparing your order!",
    message:
      "Your order is now being prepared for shipment. We'll notify you when it has been shipped.",
  },
  fulfillment_cancelled: {
    subject: "Order fulfillment update",
    heading: "Your fulfillment has been cancelled",
    message:
      "There has been an update to the fulfillment of your order. Please contact our support team if you need assistance.",
  },
  return_requested: {
    subject: "Return request received",
    heading: "We've received your return request",
    message:
      "Your return request has been received. Our team will review it and keep you updated.",
  },
  return_received: {
    subject: "Returned items received",
    heading: "We've received your return",
    message:
      "Your returned items have been marked as received. Our team will process the next steps.",
  },
}

const formatAmount = (value: unknown): number => {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : 0
  }

  if (typeof value === "string") {
    const parsed = Number(value)
    return Number.isFinite(parsed) ? parsed : 0
  }

  if (value && typeof value === "object") {
    const amount = value as {
      numeric_?: unknown
      raw_?: unknown
    }

    if (
      typeof amount.numeric_ === "number" ||
      typeof amount.numeric_ === "string"
    ) {
      return formatAmount(amount.numeric_)
    }

    if (
      typeof amount.raw_ === "number" ||
      typeof amount.raw_ === "string"
    ) {
      return formatAmount(amount.raw_)
    }
  }

  return 0
}

export async function sendOrderUpdateEmail(
  container: any,
  orderId: string,
  eventType: OrderEmailEvent
) {
  const logger = container.resolve(
    ContainerRegistrationKeys.LOGGER
  )

  const query = container.resolve(
    ContainerRegistrationKeys.QUERY
  )

  const notificationService = container.resolve(
    Modules.NOTIFICATION
  )

  const { data: orders } = await query.graph({
    entity: "order",
    fields: [
      "id",
      "display_id",
      "email",
      "total",
      "currency_code",
      "customer.first_name",
      "customer.last_name",
      "items.id",
      "items.title",
      "items.variant_title",
      "items.quantity",
      "items.unit_price",
      "items.total",
    ],
    filters: {
      id: orderId,
    },
  })

  const order = orders?.[0] as OrderRecord | undefined

  if (!order) {
    logger.warn(
      `[Order Email] Order not found: ${orderId}`
    )
    return
  }

  if (!order.email) {
    logger.warn(
      `[Order Email] No email address for order: ${orderId}`
    )
    return
  }

  const content = emailContent[eventType]

  const customerName = [
    order.customer?.first_name,
    order.customer?.last_name,
  ]
    .filter(Boolean)
    .join(" ")

  const emailItems = (order.items ?? []).map((item) => ({
    id: String(item.id ?? ""),
    title: String(item.title ?? "Product"),
    variant_title: item.variant_title
      ? String(item.variant_title)
      : undefined,
    quantity: formatAmount(item.quantity),
    unit_price: formatAmount(item.unit_price),
    total: formatAmount(item.total),
  }))

  const orderTotal = formatAmount(order.total)

  const html = await render(
    OrderUpdateEmail({
      heading: content.heading,
      message: content.message,
      orderNumber: String(order.display_id ?? order.id),
      customerName,
      items: emailItems,
      total: orderTotal,
      currencyCode: order.currency_code || "INR",
      storeName: "Jodhpuri Masale",
    })
  )

  await notificationService.createNotifications({
    to: order.email,
    channel: "email",
    template: `order-${eventType}`,
    content: {
      subject: `${content.subject} - Jodhpuri Masale`,
      html,
    },
  })

  logger.info(
    `[Order Email] ${eventType} email sent for order ${order.id} to ${order.email}`
  )
}
