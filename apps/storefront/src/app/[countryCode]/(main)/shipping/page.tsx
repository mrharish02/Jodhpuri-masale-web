import { Metadata } from "next"

import { getStorePolicies } from "@lib/data/store-policies"
import {
  PoliciesUnavailable,
  PolicyPage,
  ShippingSummary,
} from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Shipping Information | Jodhpuri Masale",
  description:
    "Find shipping charges, order processing times and delivery information for Jodhpuri Masale orders.",
}

export default async function ShippingPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params
  const { current, currencyCode } = await getStorePolicies(countryCode)

  return (
    <PolicyPage title="Shipping Information">
      <p>
        At Jodhpuri Masale, we want your favourite spices to reach your kitchen
        smoothly. The shipping information below applies to the selected
        delivery region.
      </p>

      {current ? (
        <>
          <h2 className="text-lg font-semibold text-[#7f1d1d]">
            Shipping and delivery estimates
          </h2>

          <ShippingSummary
            policies={current}
            currencyCode={currencyCode}
          />

          <h2 className="text-lg font-semibold text-[#7f1d1d]">
            Before placing your order
          </h2>

          <ul className="list-disc pl-5 space-y-2">
            <li>
              Please provide a complete and accurate delivery address and
              contact number when placing your order.
            </li>
            <li>
              Available shipping methods and final shipping charges are shown
              during checkout.
            </li>
            <li>
              Delivery estimates are indicative and may vary depending on the
              destination and courier service.
            </li>
          </ul>

          <p className="text-sm text-[#766b5e]">
            The delivery estimate is calculated after dispatch. Please refer
            to your order updates for the latest available information.
          </p>
        </>
      ) : (
        <PoliciesUnavailable />
      )}
    </PolicyPage>
  )
}
