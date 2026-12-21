"use client"

import { FormEvent, useState } from "react"
import { useSearchParams } from "next/navigation"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { resetCustomerPassword } from "@lib/data/customer"

export default function ResetPasswordPage() {
  const searchParams = useSearchParams()

  const token = searchParams.get("token")
  const email = searchParams.get("email")

  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError("")

    if (!token || !email) {
      setError("This password reset link is invalid.")
      return
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters.")
      return
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.")
      return
    }

    setLoading(true)

    try {
      const result = await resetCustomerPassword(
        email,
        token,
        password
      )

      if (!result.success) {
        throw new Error(result.error || "Unable to reset password")
      }

      setSuccess(true)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to reset password"
      )
    } finally {
      setLoading(false)
    }
  }

  if (!token || !email) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center justify-center px-4">
        <div className="text-center">
          <h1 className="mb-3 text-2xl font-semibold">
            Invalid reset link
          </h1>

          <p className="mb-6 text-sm text-gray-600">
            This password reset link is missing required information
            or is no longer valid.
          </p>

          <LocalizedClientLink
            href="/forgot-password"
            className="text-sm underline"
          >
            Request a new reset link
          </LocalizedClientLink>
        </div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center justify-center px-4">
        <div className="w-full text-center">
          <h1 className="mb-3 text-2xl font-semibold">
            Password updated
          </h1>

          <p className="mb-6 text-sm text-gray-600">
            Your password has been changed successfully.
          </p>

          <LocalizedClientLink
            href="/account"
            className="inline-block rounded-md bg-black px-6 py-3 text-sm font-medium text-white"
          >
            Continue to login
          </LocalizedClientLink>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-md items-center justify-center px-4">
      <div className="w-full">
        <h1 className="mb-2 text-2xl font-semibold">
          Reset your password
        </h1>

        <p className="mb-8 text-sm text-gray-600">
          Enter a new password for your account.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              New password
            </label>

            <input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="mb-2 block text-sm font-medium"
            >
              Confirm password
            </label>

            <input
              id="confirm-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
            {loading ? "Updating..." : "Reset password"}
          </button>
        </form>
      </div>
    </div>
  )
}
