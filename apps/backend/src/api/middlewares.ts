import {
  configureStoreSearch,
  defineMiddlewares,
  MedusaRequest,
  MedusaResponse,
  MedusaNextFunction,
} from "@medusajs/framework/http"

import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

const preventGoogleAccountDuplicateSignup = async (
  req: MedusaRequest,
  res: MedusaResponse,
  next: MedusaNextFunction
) => {
  try {
    const { email } = req.body as { email?: string }

    if (!email?.trim()) {
      return res.status(400).json({
        message: "Email is required.",
      })
    }

    const normalizedEmail = email.trim().toLowerCase()

    const query = req.scope.resolve(
      ContainerRegistrationKeys.QUERY
    )

    // Find an existing active customer.
    const { data: customers } = await query.graph({
      entity: "customer",
      fields: ["id", "email", "has_account"],
      filters: {
        email: normalizedEmail,
      },
    })

    const existingCustomer = customers.find(
      (customer) =>
        customer.has_account &&
        customer.email?.toLowerCase() === normalizedEmail
    )

    if (!existingCustomer) {
      return next()
    }

    // Find Google provider identities.
    const { data: googleIdentities } = await query.graph({
      entity: "provider_identity",
      fields: [
        "provider",
        "auth_identity.app_metadata",
      ],
      filters: {
        provider: "google",
      },
    })

    const linkedToGoogle = googleIdentities.some(
      (identity) =>
        identity.auth_identity?.app_metadata?.customer_id ===
        existingCustomer.id
    )

    if (linkedToGoogle) {
      return res.status(409).json({
        type: "google_account_exists",
        message:
          "An account already exists with this email. Please continue with Google to log in.",
      })
    }

    return next()
  } catch (error) {
    return next(error)
  }
}

export default defineMiddlewares({
  routes: [
    {
      method: ["POST"],
      matcher: "/store/search",
      middlewares: [
        configureStoreSearch({
          allowed_indexes: {
            product: true,
          },
        }),
      ],
    },
    {
      method: ["POST"],
      matcher: "/auth/customer/emailpass/register",
      middlewares: [
        preventGoogleAccountDuplicateSignup,
      ],
    },
  ],
})
