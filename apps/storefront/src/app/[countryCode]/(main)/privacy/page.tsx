import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Privacy Policy | Jodhpuri Masale",
  description: `Learn how ${STORE_NAME} handles information provided through its website.`,
}

export default function PrivacyPage() {
  return (
    <PolicyPage title="Privacy Policy">
      <p>
        Your privacy matters to us. This policy explains how {STORE_NAME}
        handles information you provide while browsing our website, creating
        an account or placing an order.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        1. Information we collect
      </h2>
      <p>
        Depending on how you use our website, information may include your
        name, email address, phone number, billing details, delivery address
        and order information.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        2. How we use your information
      </h2>
      <p>
        Information may be used to process orders, arrange delivery, manage
        customer accounts, respond to enquiries, provide order updates and
        improve the shopping experience.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        3. Payments
      </h2>
      <p>
        Payments are handled through the payment options made available
        during checkout. Payment service providers may process transaction
        information in accordance with their own privacy policies and terms.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        4. Cookies and website functionality
      </h2>
      <p>
        The website may use cookies or similar technologies to support
        essential functions such as shopping cart activity, account sessions
        and website preferences.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        5. Sharing of information
      </h2>
      <p>
        Information may be shared with service providers where necessary to
        operate the store, process transactions, provide customer support or
        arrange delivery. We do not describe this as permission for unrelated
        third-party marketing.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        6. Data security and retention
      </h2>
      <p>
        We take reasonable steps to protect information handled through our
        website. Information may be retained for as long as necessary for
        order administration, customer support, legal obligations and
        legitimate business requirements.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        7. Changes to this policy
      </h2>
      <p>
        This policy may be updated from time to time. Any revised version will
        be published on this page.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        8. Contact
      </h2>
      <p>
        For questions about this privacy policy or information associated
        with your account, please visit our Contact Us page.
      </p>
    </PolicyPage>
  )
}
