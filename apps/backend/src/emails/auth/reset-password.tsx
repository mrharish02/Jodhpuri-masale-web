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
  resetPasswordUrl: string
  storeName?: string
}

export default function ResetPassword({
  resetPasswordUrl,
  storeName = "Jodhpuri Masale",
}: Props) {
  return (
    <EmailLayout preview="Reset your account password">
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
          Reset your password
        </Text>

        <Text
          style={{
            color: "#555555",
            fontSize: "15px",
            lineHeight: "25px",
          }}
        >
          We received a request to reset the password
          associated with your {storeName} account.
        </Text>

        <Section style={{ textAlign: "center", padding: "20px 0" }}>
          <EmailButton href={resetPasswordUrl}>
            Reset Password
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
          href={resetPasswordUrl}
          style={{
            color: "#671d25",
            fontSize: "12px",
            wordBreak: "break-all",
          }}
        >
          {resetPasswordUrl}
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
          If you did not request a password reset, ignore
          this email. Your existing password will remain unchanged.
        </Text>
      </Section>

      <EmailFooter storeName={storeName} />
    </EmailLayout>
  )
}