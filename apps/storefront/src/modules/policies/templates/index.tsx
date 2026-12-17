import { convertToLocale } from "@lib/util/money"
import { formatDayRange, StorePolicies } from "@lib/util/store-policies"

export const formatShippingRate = (rate: number, currencyCode: string) =>
  rate === 0
    ? "Free"
    : convertToLocale({ amount: rate, currency_code: currencyCode })

export const PolicyPage = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <main
    className="content-container max-w-3xl py-12 md:py-16"
    data-testid="policy-page"
  >
    <div className="mb-8">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9a7651] mb-3">
        Jodhpuri Masale
      </p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-[#7f1d1d]">
        {title}
      </h1>
      <div className="mt-5 h-px w-16 bg-[#b58b5b]" />
    </div>

    <div className="flex flex-col gap-5 text-sm md:text-base leading-7 text-[#51483f]">
      {children}
    </div>
  </main>
)

export const PoliciesUnavailable = () => (
  <p className="text-[#766b5e]">
    Policy details for this region have not been published yet. Please check
    the available shipping and return information at checkout before placing
    your order.
  </p>
)

export const ShippingSummary = ({
  policies,
  currencyCode,
}: {
  policies: StorePolicies
  currencyCode: string
}) => (
  <dl className="grid grid-cols-[minmax(110px,auto)_1fr] gap-x-6 gap-y-3 rounded-lg border border-[#eee3d5] bg-[#faf7f1] p-5">
    <dt className="text-[#8b7865]">Shipping rate</dt>
    <dd className="font-medium text-[#342d26]">
      {formatShippingRate(policies.shippingRate, currencyCode)}
    </dd>

    <dt className="text-[#8b7865]">Processing time</dt>
    <dd className="font-medium text-[#342d26]">
      {formatDayRange(policies.handlingDays)} business days
    </dd>

    <dt className="text-[#8b7865]">Delivery time</dt>
    <dd className="font-medium text-[#342d26]">
      {formatDayRange(policies.transitDays)} business days after dispatch
    </dd>
  </dl>
)

export const PlaceholderNotice = () => null
