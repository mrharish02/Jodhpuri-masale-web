import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import { PoliciesUnavailable, PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Returns and Refunds | Jodhpuri Masale",
  description:
    "Read the return and refund information for orders placed with Jodhpuri Masale.",
}

export default async function ReturnsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const { current } = await getStorePolicies(countryCode)

  return (
    <PolicyPage title="Returns & Refunds">
      <p>
        We want you to have a good experience shopping with Jodhpuri Masale.
        Please review the return information applicable to your delivery
        region before placing an order.
      </p>

      {current ? (
        <>
          <div className="rounded-lg border border-[#eee3d5] bg-[#faf7f1] p-5">
            <p className="text-sm text-[#8b7865]">Return window</p>
            <p className="mt-1 text-xl font-semibold text-[#7f1d1d]">
              {current.returnWindowDays} days from delivery
            </p>

            <p className="mt-4 text-sm text-[#8b7865]">Return shipping</p>
            <p className="mt-1 font-medium text-[#342d26]">
              {current.freeReturns
                ? "Free return shipping"
                : "Return shipping costs are paid by the customer"}
            </p>
          </div>

          <h2 className="text-lg font-semibold text-[#7f1d1d]">
            Return requests
          </h2>

          <p>
            If you need to request a return, please use the return option
            available in your account for the relevant order, where applicable.
            Keep your order details available when making a request.
          </p>

          <p>
            Return requests are subject to the return window and the applicable
            return conditions for your order.
          </p>

          <h2 className="text-lg font-semibold text-[#7f1d1d]">
            Refunds
          </h2>

          <p>
            Once a return has been reviewed and approved, the refund process
            will be handled through the applicable payment method and payment
            provider.
          </p>
        </>
      ) : (
        <PoliciesUnavailable />
      )}
    </PolicyPage>
  )
}
