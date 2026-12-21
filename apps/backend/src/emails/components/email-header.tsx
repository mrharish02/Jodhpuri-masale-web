import { Section, Text } from "@react-email/components"

type Props = {
  storeName?: string
}

export default function EmailHeader({
  storeName = "Jodhpuri Masale",
}: Props) {
  return (
    <Section
      style={{
        backgroundColor: "#671d25",
        padding: "26px 30px",
        textAlign: "center",
      }}
    >
      <Text
        style={{
          color: "#ffffff",
          fontSize: "24px",
          fontWeight: "bold",
          margin: 0,
          letterSpacing: "0.5px",
        }}
      >
        {storeName}
      </Text>
    </Section>
  )
}