"use client"

import { FormEvent, useState } from "react"
import Link from "next/link"

import { requestPasswordReset } from "@lib/data/customer"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    setError("")
    setLoading(true)

    try {
      const result = await requestPasswordReset(email)

      if (!result.success) {
        setError(result.error || "Something went wrong")
        return
      }

      setSubmitted(true)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center justify-center px-4">
        <div className="w-full text-center">
          <h1 className="mb-3 text-2xl font-semibold">
            Check your email
          </h1>

          <p className="mb-6 text-sm text-gray-600">
            If an account exists for{" "}
            <span className="font-medium text-gray-900">
              {email}
            </span>
            , we&apos;ve sent you a password reset link.
          </p>

          <LocalizedClientLink
            href="/account"
            className="text-sm font-medium underline"
          >
            Back to login
          </LocalizedClientLink>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center justify-center px-4">
      <div className="w-full">
        <h1 className="mb-2 text-2xl font-semibold">
          Forgot your password?
        </h1>

        <p className="mb-8 text-sm text-gray-600">
          Enter your email address and we&apos;ll send you a link
          to reset your password.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-black px-4 py-3 text-sm font-medium text-white disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <LocalizedClientLink
            href="/account"
            className="text-sm text-gray-600 underline"
          >
            Back to login
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  )
}