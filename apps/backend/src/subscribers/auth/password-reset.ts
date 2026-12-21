import { render } from "@react-email/render"

import {
  Modules,
  ContainerRegistrationKeys,
} from "@medusajs/framework/utils"

import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/framework"

import ResetPassword from "@emails/auth/reset-password"

type PasswordResetEvent = {
  entity_id: string
  actor_type: string
  token: string
  metadata?: Record<string, unknown>
}

export default async function passwordResetHandler({
  event: { data },
  container,
}: SubscriberArgs<PasswordResetEvent>) {
  const notificationService = container.resolve(
    Modules.NOTIFICATION
  )

  const config = container.resolve(
    ContainerRegistrationKeys.CONFIG_MODULE
  )

  let resetUrlPrefix: string

  if (data.actor_type === "customer") {
    resetUrlPrefix =
      config.admin.storefrontUrl ||
      process.env.STOREFRONT_URL ||
      "http://localhost:8000"
  } else if (data.actor_type === "user") {
    const backendUrl =
      config.admin.backendUrl &&
      config.admin.backendUrl !== "/"
        ? config.admin.backendUrl
        : "http://localhost:9000"

    resetUrlPrefix = `${backendUrl}${config.admin.path}`
  } else {
    return
  }

  const resetPath =
    data.actor_type === "customer"
      ? process.env.STOREFRONT_RESET_PATH || "/in/reset-password"
      : "/reset-password"

  const resetUrl = new URL(resetPath, resetUrlPrefix)

  resetUrl.searchParams.set("token", data.token)
  resetUrl.searchParams.set("email", data.entity_id)

  const html = await render(
    ResetPassword({
      resetPasswordUrl: resetUrl.toString(),
      storeName: "Jodhpuri Masale",
    })
  )

  await notificationService.createNotifications({
    to: data.entity_id,
    channel: "email",
    template: "password-reset",
    content: {
      subject: "Reset your password - Jodhpuri Masale",
      html,
    },
  })
}

export const config: SubscriberConfig = {
  event: "auth.password_reset",
}