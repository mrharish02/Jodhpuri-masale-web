import { Section, Text } from "@react-email/components"

type Props = {
  storeName?: string
}

export default function EmailFooter({
  storeName = "Jodhpuri Masale",
}: Props) {
  return (
    <Section
      style={{
        borderTop: "1px solid #eeeeee",
        padding: "20px 30px",
        textAlign: "center",
      }}
    >
      <Text
        style={{
          color: "#888888",
          fontSize: "12px",
          margin: "0 0 8px",
        }}
      >
        This is an automated email. Please do not reply.
      </Text>

      <Text
        style={{
          color: "#aaaaaa",
          fontSize: "12px",
          margin: 0,
        }}
      >
        © {new Date().getFullYear()} {storeName}. All rights reserved.
      </Text>
    </Section>
  )
}