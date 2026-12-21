import {
  Section,
  Text,
  Hr,
  Link,
} from "@react-email/components"

import EmailLayout from "@emails/components/email-layout"
import EmailHeader from "@emails/components/email-header"
import EmailFooter from "@emails/components/email-footer"
import EmailButton from "@emails/components/email-button"

type Props = {
  verificationUrl: string
  storeName?: string
}

export default function VerifyEmail({
  verificationUrl,
  storeName = "Jodhpuri Masale",
}: Props) {
  return (
    <EmailLayout preview="Verify your email address">
      <EmailHeader storeName={storeName} />

      <Section style={{ padding: "35px 30px" }}>
        <Text
          style={{
            fontSize: "23px",
            fontWeight: "bold",
            color: "#222222",
            margin: "0 0 18px",
          }}
        >
          Verify your email address
        </Text>

        <Text
          style={{
            color: "#555555",
            fontSize: "15px",
            lineHeight: "25px",
          }}
        >
          Welcome to {storeName}!
        </Text>

        <Text
          style={{
            color: "#555555",
            fontSize: "15px",
            lineHeight: "25px",
          }}
        >
          Thank you for creating an account. Please verify
          your email address to complete your registration.
        </Text>

        <Section style={{ textAlign: "center", padding: "20px 0" }}>
          <EmailButton href={verificationUrl}>
            Verify Email Address
          </EmailButton>
        </Section>

        <Text
          style={{
            color: "#777777",
            fontSize: "13px",
            lineHeight: "22px",
          }}
        >
          If the button doesn't work, copy and paste this
          link into your browser:
        </Text>

        <Link
          href={verificationUrl}
          style={{
            color: "#671d25",
            fontSize: "12px",
            wordBreak: "break-all",
          }}
        >
          {verificationUrl}
        </Link>

        <Hr
          style={{
            borderColor: "#eeeeee",
            margin: "25px 0",
          }}
        />

        <Text
          style={{
            color: "#999999",
            fontSize: "12px",
            lineHeight: "20px",
          }}
        >
          If you did not create this account, you can safely
          ignore this email.
        </Text>
      </Section>

      <EmailFooter storeName={storeName} />
    </EmailLayout>
  )
}