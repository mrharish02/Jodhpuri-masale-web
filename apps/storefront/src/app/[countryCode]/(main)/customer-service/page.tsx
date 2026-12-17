import { Metadata } from "next"

import { PolicyPage } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: "Customer Service | Jodhpuri Masale",
  description:
    "Find answers to frequently asked questions about orders, payments, shipping, returns and Jodhpuri Masale products.",
}

export default function CustomerServicePage() {
  return (
    <PolicyPage title="Customer Service">
      <p className="text-lg leading-8">
        Welcome to Jodhpuri Masale Customer Service. We're here to help
        make your shopping experience simple and convenient. Whether you
        have a question about an order, delivery, payment or our products,
        you'll find helpful information below.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        Frequently Asked Questions
      </h2>

      <h3 className="font-semibold">
        1. How can I place an order?
      </h3>
      <p>
        Browse our products, select the items you'd like to purchase,
        add them to your cart and proceed to checkout. Enter your
        delivery details and complete the payment to place your order.
      </p>

      <h3 className="font-semibold">
        2. How can I track my order?
      </h3>
      <p>
        Once your order has been shipped, tracking information will
        be shared with you when available. You can use the tracking
        details to follow your shipment.
      </p>

      <h3 className="font-semibold">
        3. What payment methods are accepted?
      </h3>
      <p>
        Available payment methods are displayed during checkout.
        You can select from the options offered at the time of
        placing your order.
      </p>

      <h3 className="font-semibold">
        4. Can I cancel my order?
      </h3>
      <p>
        If you need to cancel an order, please contact us as soon
        as possible with your order details. Cancellation may depend
        on the order's processing and shipping status.
      </p>

      <h3 className="font-semibold">
        5. What if I receive a damaged or incorrect product?
      </h3>
      <p>
        We're sorry if something isn't right with your order.
        Please contact our customer service team with your order
        number, a description of the issue and clear photographs
        of the product and packaging so we can assist you.
      </p>

      <h3 className="font-semibold">
        6. Can I return a product?
      </h3>
      <p>
        Return requests are handled according to our Return and
        Refund Policy. Please review the policy for eligibility
        and instructions before submitting a request.
      </p>

      <h3 className="font-semibold">
        7. How are refunds processed?
      </h3>
      <p>
        Approved refunds are processed according to our Return
        and Refund Policy and the applicable payment method.
        Our team will assist you if you have questions about
        a refund.
      </p>

      <h3 className="font-semibold">
        8. How should I store spices?
      </h3>
      <p>
        Store spices in airtight containers in a cool, dry place,
        away from direct sunlight and moisture. Always close the
        packaging properly after use to help preserve their
        freshness, colour and aroma.
      </p>

      <h3 className="font-semibold">
        9. Where can I find product ingredients and details?
      </h3>
      <p>
        Product descriptions and packaging provide relevant
        information such as ingredients, net weight and nutritional
        details wherever applicable. Please check the product
        packaging for the most accurate information.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        Need More Help?
      </h2>

      <p>
        Couldn't find the answer you were looking for? Our team
        will be happy to assist you. Reach out to us through
        any of the following channels.
      </p>

      <h3 className="font-semibold">Call Us</h3>
      <p>
        +91 94133 20197
      </p>

      <h3 className="font-semibold">WhatsApp</h3>
      <p>
        +91 95878 01970
      </p>

      <h3 className="font-semibold">Email Us</h3>
      <p>
        shreeramdevmasalaudhyog@gmail.com
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        Our Commitment
      </h2>
      <p>
        At Jodhpuri Masale, customer satisfaction matters to us.
        We value your trust and will do our best to provide helpful
        support and a smooth shopping experience.
      </p>
    </PolicyPage>
  )
}
