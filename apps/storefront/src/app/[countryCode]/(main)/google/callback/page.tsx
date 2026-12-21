"use client"

import { useEffect, useRef, useState } from "react"
import {
  useRouter,
  useSearchParams,
  useParams,
} from "next/navigation"

import { sdk } from "@lib/config"
import { setCustomerAuthToken } from "@lib/data/customer"

const GoogleCallback = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { countryCode } = useParams<{ countryCode: string }>()

  const [error, setError] = useState<string | null>(null)

  // Prevent duplicate OAuth callback processing in React Strict Mode.
  const callbackStarted = useRef(false)

  useEffect(() => {
    const code = searchParams.get("code")

    if (!code || callbackStarted.current) {
      return
    }

    callbackStarted.current = true

    const authenticate = async () => {
      try {
        const queryParams = Object.fromEntries(
          searchParams.entries()
        )

        // Exchange Google's authorization code for a Medusa token.
        const result = await sdk.auth.callback(
          "customer",
          "google",
          queryParams
        )

        if (typeof result !== "string") {
          throw new Error(
            "Google authentication did not return a token"
          )
        }

        let token = result

        const decodePayload = (jwt: string) => {
          const parts = jwt.split(".")

          if (parts.length !== 3) {
            throw new Error("Invalid authentication token")
          }

          return JSON.parse(
            atob(parts[1].replace(/-/g, "+").replace(/_/g, "/"))
          )
        }

        let payload = decodePayload(token)

        // The Google linking hook may have updated the database,
        // while the initial callback token still contains stale metadata.
        if (!payload.actor_id) {
          console.log(
            "[GOOGLE CALLBACK] Initial token is unlinked. Refreshing..."
          )

          const refreshResponse = await sdk.auth.refresh()

          // Medusa refresh response contains the token property.
          const refreshedToken =
            typeof refreshResponse === "string"
              ? refreshResponse
              : refreshResponse?.token

          if (!refreshedToken) {
            throw new Error(
              "Google authentication token refresh failed"
            )
          }

          token = refreshedToken
          payload = decodePayload(token)

          console.log("[GOOGLE CALLBACK] Refreshed token status", {
            actor_id: payload.actor_id,
            auth_identity_id: payload.auth_identity_id,
            customer_id: payload.app_metadata?.customer_id,
          })
        }

        // Do not continue unless the token is associated with a customer.
        if (!payload.actor_id) {
          throw new Error(
            "Google authentication succeeded, but customer account linking failed."
          )
        }

        // Store the final authenticated customer token.
        await setCustomerAuthToken(token)

        // Redirect to the localized customer account page.
        router.replace(`/${countryCode}/account`)
        router.refresh()
      } catch (error) {
        console.error("Google authentication failed:", error)

        setError(
          error instanceof Error
            ? error.message
            : "Google authentication failed"
        )
      }
    }

    authenticate()
  }, [searchParams, router, countryCode])

  if (error) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20">
        <h1 className="text-large-semi mb-4">
          Google login failed
        </h1>

        <p className="text-ui-fg-subtle mb-6">
          {error}
        </p>

        <button
          onClick={() =>
            router.replace(`/${countryCode}/account`)
          }
          className="underline"
        >
          Back to login
        </button>
      </div>
    )
  }

  return (
    <div className="w-full flex items-center justify-center py-20">
      <p>Signing you in...</p>
    </div>
  )
}

export default GoogleCallback
