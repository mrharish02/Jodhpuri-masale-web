import { render } from "@react-email/render"

import {
  Modules,
  ContainerRegistrationKeys,
} from "@medusajs/framework/utils"

import type {
  SubscriberArgs,
  SubscriberConfig,
} from "@medusajs/framework"

import VerifyEmail from "@emails/auth/verify-email"

type VerificationEvent = {
  entity_id: string
  entity_type: string
  code_provider: string
  auth_identity_id: string
  code: string
  expires_at: string
  metadata?: Record<string, unknown>
}

export default async function verificationRequestedHandler({
  event: { data },
  container,
}: SubscriberArgs<VerificationEvent>) {
  // Only handle email verification.
  if (data.entity_type !== "email") {
    return
  }

  const notificationService = container.resolve(
    Modules.NOTIFICATION
  )

  const config = container.resolve(
    ContainerRegistrationKeys.CONFIG_MODULE
  )

  const storefrontUrl =
    config.admin.storefrontUrl ||
    process.env.STOREFRONT_URL ||
    "http://localhost:8000"

  const verificationPath =
    process.env.STOREFRONT_VERIFY_PATH || "/verify-account"

  const verificationUrl = new URL(
    verificationPath,
    storefrontUrl
  )

  verificationUrl.searchParams.set("token", data.code)
  verificationUrl.searchParams.set("email", data.entity_id)

  const html = await render(
    VerifyEmail({
      verificationUrl: verificationUrl.toString(),
      storeName: "Jodhpuri Masale",
    })
  )

  await notificationService.createNotifications({
    to: data.entity_id,
    channel: "email",
    template: "email-verification",
    content: {
      subject: "Verify your email - Jodhpuri Masale",
      html,
    },
  })
}

export const config: SubscriberConfig = {
  event: "auth.verification_requested",
}