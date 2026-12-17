import { Metadata } from "next"

import { PolicyPage } from "@modules/policies/templates"

export const metadata: Metadata = {
  title: "About Us | Jodhpuri Masale",
  description:
    "Discover Jodhpuri Masale and our passion for bringing the flavours of Indian spices to your kitchen.",
}

export default function AboutPage() {
  return (
    <PolicyPage title="Our Story">
      <p className="text-lg leading-8">
        Every memorable meal begins with the right ingredients. At Jodhpuri
        Masale, we celebrate the flavours, aromas and traditions that make
        Indian food special.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        Inspired by Jodhpur
      </h2>
      <p>
        Inspired by the rich food culture of Rajasthan, Jodhpuri Masale brings
        together the spirit of traditional Indian cooking and the convenience
        of shopping online. Our name reflects our connection to Jodhpur and
        the vibrant culinary heritage of the region.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        The flavours that bring us together
      </h2>
      <p>
        From the warmth of turmeric to the colour of chilli and the aroma of
        coriander, spices are at the heart of countless Indian recipes. We
        believe the right blend can turn everyday cooking into something
        memorable.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        Our approach
      </h2>
      <p>
        We aim to make discovering and buying everyday spices simple. We want
        our customers to find the products they need, understand what they
        are buying and enjoy a smooth shopping experience.
      </p>

      <h2 className="text-lg font-semibold text-[#7f1d1d]">
        From our store to your kitchen
      </h2>
      <p>
        Thank you for being a part of the Jodhpuri Masale journey. We look
        forward to being a small part of the meals, celebrations and memories
        you create.
      </p>
    </PolicyPage>
  )
}
