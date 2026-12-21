import {
  AbstractNotificationProviderService,
} from "@medusajs/framework/utils"

import type {
  ProviderSendNotificationDTO,
  ProviderSendNotificationResultsDTO,
} from "@medusajs/framework/types"

import nodemailer from "nodemailer"
import type { Transporter } from "nodemailer"

type GmailOptions = {
  user: string
  app_password: string
  from?: string
}

type EmailContent = {
  subject?: string
  html?: string
  text?: string
}

class GmailNotificationProviderService extends AbstractNotificationProviderService {
  static identifier = "gmail"

  private transporter: Transporter
  private options: GmailOptions

  constructor(_container: unknown, options: GmailOptions) {
    super()

    this.options = options

    this.transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: options.user,
        pass: options.app_password,
      },
    })
  }

  static validateOptions(options: Record<string, unknown>) {
    if (!options.user) {
      throw new Error("GMAIL_USER is required")
    }

    if (!options.app_password) {
      throw new Error("GMAIL_APP_PASSWORD is required")
    }
  }

  async send(
    notification: ProviderSendNotificationDTO
  ): Promise<ProviderSendNotificationResultsDTO> {
    const rawContent = notification.content

    const content: EmailContent =
      typeof rawContent === "string"
        ? { html: rawContent }
        : (rawContent as EmailContent) || {}

    if (!content.html && !content.text) {
      throw new Error(
        `Email content is empty for template: ${notification.template}`
      )
    }

    const result = await this.transporter.sendMail({
      from:
        notification.from ||
        this.options.from ||
        this.options.user,

      to: notification.to,

      subject:
        content.subject ||
        notification.template ||
        "Jodhpuri Masale",

      html: content.html || undefined,
      text: content.text || undefined,
    })

    return {
      id: result.messageId,
    }
  }
}

export default GmailNotificationProviderService