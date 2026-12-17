import { Metadata } from "next"

import { STORE_NAME } from "@lib/util/site"
import { PolicyPage } from "@modules/policies/templates"

export const dynamic = "force-static"
export const revalidate = 60

export const metadata: Metadata = {
  title: "Contact Us | Jodhpuri Masale",
  description:
    "Get in touch with Jodhpuri Masale for product enquiries, order support and assistance.",
}

export default function ContactPage() {
  return (
    <PolicyPage title="Contact Us">
      <p className="text-lg leading-8">
        We'd love to hear from you! Whether you have a question about our
        products, an existing order or anything else, our team is here to help.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-lg border border-[#eee3d5] bg-[#faf7f1] p-5">
          <p className="text-xs uppercase tracking-wider text-[#9a7651]">
            Call us
          </p>
          <a
            href="tel:+919413320197"
            className="mt-2 block text-lg font-semibold text-[#7f1d1d] hover:underline"
          >
            +91 94133 20197
          </a>
          <p className="mt-2 text-sm text-[#766b5e]">
            For enquiries and customer support.
          </p>
        </div>

        <div className="rounded-lg border border-[#eee3d5] bg-[#faf7f1] p-5">
          <p className="text-xs uppercase tracking-wider text-[#9a7651]">
            WhatsApp
          </p>
          <a
            href="https://wa.me/919587801970"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-lg font-semibold text-[#7f1d1d] hover:underline"
          >
            +91 95878 01970
          </a>
          <p className="mt-2 text-sm text-[#766b5e]">
            Message us on WhatsApp for assistance.
          </p>
        </div>

        <div className="rounded-lg border border-[#eee3d5] bg-[#faf7f1] p-5 sm:col-span-2">
          <p className="text-xs uppercase tracking-wider text-[#9a7651]">
            Email us
          </p>
          <a
            href="mailto:shreeramdevmasalaudhyog@gmail.com"
            className="mt-2 block break-all font-semibold text-[#7f1d1d] hover:underline"
          >
            shreeramdevmasalaudhyog@gmail.com
          </a>
          <p className="mt-2 text-sm text-[#766b5e]">
            For order-related queries and general enquiries.
          </p>
        </div>
      </div>

      <h2 className="mt-4 text-lg font-semibold text-[#7f1d1d]">
        Our Location
      </h2>

      <div className="overflow-hidden rounded-lg border border-[#eee3d5]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3579.467573490525!2d73.0095589!3d26.2139928!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418bc3ff4ffd11%3A0x7548defdd06dd2e7!2sShri%20Ramdev%20Masala%20Udhyog%20Basni%2CK.K.%20Colony%20Jodhpur!5e0!3m2!1sen!2sin!4v1797419732904!5m2!1sen!2sin"
          width="100%"
          height="380"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="Jodhpuri Masale - Our Location"
        />
      </div>

      <div className="rounded-lg border border-[#eee3d5] bg-[#faf7f1] p-5">
        <p className="font-semibold text-[#342d26]">
          Jodhpuri Masale
        </p>
        <p className="mt-2 text-sm leading-6 text-[#766b5e]">
          4/108 KK Colony, Basni,
          <br />
          Jodhpur, Rajasthan – 342005,
          <br />
          India.
        </p>

        <a
          href="https://www.google.com/maps/dir/?api=1&destination=26.2139928,73.0095589"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-sm font-medium text-[#8b2525] hover:underline"
        >
          Get Directions →
        </a>
      </div>

      <div className="rounded-lg border border-[#d5eadb] bg-[#f2faf4] p-5">
        <h3 className="font-semibold text-[#245c37]">
          Need help? We're just a message away!
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#52705b]">
          Have a question about our products or an existing order? Connect
          with our team directly on WhatsApp. We'll be happy to help.
        </p>

        <a
          href="https://wa.me/919587801970?text=Hello%20Jodhpuri%20Masale%2C%20I%20need%20some%20assistance."
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1eae54]"
        >
          <span>Chat with us on WhatsApp</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <h2 className="mt-4 text-lg font-semibold text-[#7f1d1d]">
        Need help with an order?
      </h2>
      <p>
        When contacting us about an existing order, please include your order
        number so we can assist you more efficiently.
      </p>

      <p className="text-sm text-[#766b5e]">
        Thank you for choosing {STORE_NAME}. We appreciate your trust and
        support!
      </p>
    </PolicyPage>
  )
}