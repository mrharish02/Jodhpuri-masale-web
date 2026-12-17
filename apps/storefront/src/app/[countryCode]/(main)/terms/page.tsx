import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Terms & Conditions | Jodhpuri Masale",
  description: `Terms and conditions for using the ${STORE_NAME} website and placing orders.`,
}

export default function TermsPage() {
  return (
    <PolicyPage title="Terms & Conditions">
      <p>
        Welcome to {STORE_NAME}. By accessing this website or placing an
        order, you agree to use the website in accordance with these terms.
        Please read them carefully before making a purchase.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        1. Website use
      </h2>
      <p>
        You agree to provide accurate information when creating an account,
        placing an order or contacting us. You are responsible for maintaining
        the confidentiality of your account credentials and for activity
        carried out through your account.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        2. Products and availability
      </h2>
      <p>
        We make reasonable efforts to display product descriptions, images and
        information accurately. Product appearance may vary slightly from
        images displayed on the website. Product availability may change
        without prior notice.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        3. Pricing and orders
      </h2>
      <p>
        Product prices and applicable charges are displayed on the website.
        The final order amount, including applicable shipping charges and
        taxes, will be shown during checkout before you confirm your order.
      </p>
      <p>
        Placing an order is a request to purchase the selected products.
        Order confirmation and processing are subject to successful order
        creation, product availability and applicable payment verification.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        4. Payments
      </h2>
      <p>
        Payments are processed through the payment methods made available
        during checkout. Payment transactions may be subject to the terms and
        conditions of the relevant payment service provider.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        5. Shipping, returns and refunds
      </h2>
      <p>
        Shipping, returns and refunds are governed by the policies published
        on this website. Please review our{" "}
        <a href="/shipping" className="text-[#8b2525] underline">
          Shipping Information
        </a>{" "}
        and{" "}
        <a href="/returns" className="text-[#8b2525] underline">
          Returns & Refunds
        </a>{" "}
        pages before placing an order.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        6. Changes to these terms
      </h2>
      <p>
        We may update these terms when necessary. The updated version will
        be published on this page. Your continued use of the website after
        changes are published indicates that you have reviewed the updated
        terms.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        7. Contact
      </h2>
      <p>
        If you have questions about these terms, please visit our Contact Us
        page.
      </p>
    </PolicyPage>
  )
}
