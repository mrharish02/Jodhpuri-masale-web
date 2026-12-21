
import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Text,
  Hr,
} from "@react-email/components"

type OrderItem = {
  id: string
  title?: string
  variant_title?: string
  quantity?: number
  unit_price?: number
  total?: number
}

type OrderUpdateEmailProps = {
  storeName?: string
  heading: string
  message: string
  orderNumber: string
  customerName?: string
  items?: OrderItem[]
  total?: number
  currencyCode?: string
}

export default function OrderUpdateEmail({
  storeName = "Jodhpuri Masale",
  heading,
  message,
  orderNumber,
  customerName,
  items = [],
  total,
  currencyCode = "INR",
}: OrderUpdateEmailProps) {
  const formatPrice = (amount?: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currencyCode.toUpperCase(),
    }).format(amount ?? 0)

  return (
    <Html>
      <Head />
      <Preview>{heading} - Order #{orderNumber}</Preview>

      <Body style={styles.body}>
        <Container style={styles.container}>
          <Section style={styles.header}>
            <Text style={styles.brand}>{storeName}</Text>
          </Section>

          <Section style={styles.content}>
            <Text style={styles.heading}>{heading}</Text>

            <Text style={styles.text}>
              Hello {customerName || "there"},
            </Text>

            <Text style={styles.text}>{message}</Text>

            <Section style={styles.orderBox}>
              <Text style={styles.label}>ORDER NUMBER</Text>
              <Text style={styles.orderNumber}>
                #{orderNumber}
              </Text>
            </Section>

            {items.length > 0 && (
              <>
                <Text style={styles.sectionHeading}>
                  Order summary
                </Text>

                {items.map((item) => (
                  <Section key={item.id} style={styles.item}>
                    <Text style={styles.itemName}>
                      {item.title || "Product"}
                      {item.variant_title
                        ? ` - ${item.variant_title}`
                        : ""}
                    </Text>

                    <Text style={styles.itemDetails}>
                      Qty: {item.quantity || 1}
                      {"  "} | {"  "}
                      {formatPrice(item.total)}
                    </Text>
                  </Section>
                ))}

                <Hr style={styles.divider} />

                {total !== undefined && (
                  <Section style={styles.totalRow}>
                    <Text style={styles.totalLabel}>
                      Order total
                    </Text>
                    <Text style={styles.totalValue}>
                      {formatPrice(total)}
                    </Text>
                  </Section>
                )}
              </>
            )}

            <Text style={styles.footerText}>
              Thank you for shopping with {storeName}.
              We truly appreciate your support!
            </Text>
          </Section>

          <Section style={styles.footer}>
            <Text style={styles.footerSmall}>
              © {new Date().getFullYear()} {storeName}
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  )
}

const styles: Record<string, React.CSSProperties> = {
  body: {
    backgroundColor: "#f6f4f2",
    fontFamily: "Arial, sans-serif",
    margin: 0,
    padding: "30px 10px",
  },
  container: {
    maxWidth: "600px",
    margin: "0 auto",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    overflow: "hidden",
  },
  header: {
    backgroundColor: "#671d25",
    padding: "22px 30px",
    textAlign: "center",
  },
  brand: {
    color: "#ffffff",
    fontSize: "23px",
    fontWeight: "bold",
    margin: 0,
  },
  content: {
    padding: "30px",
  },
  heading: {
    color: "#671d25",
    fontSize: "25px",
    fontWeight: "bold",
    margin: "0 0 20px",
  },
  text: {
    color: "#444444",
    fontSize: "14px",
    lineHeight: "24px",
  },
  orderBox: {
    backgroundColor: "#faf5f3",
    border: "1px solid #eadbd9",
    padding: "15px 20px",
    margin: "25px 0",
  },
  label: {
    color: "#777777",
    fontSize: "11px",
    letterSpacing: "1px",
    margin: "0 0 5px",
  },
  orderNumber: {
    color: "#671d25",
    fontSize: "19px",
    fontWeight: "bold",
    margin: 0,
  },
  sectionHeading: {
    fontSize: "17px",
    fontWeight: "bold",
    color: "#333333",
  },
  item: {
    padding: "8px 0",
  },
  itemName: {
    color: "#333333",
    fontSize: "14px",
    fontWeight: "bold",
    margin: "0 0 5px",
  },
  itemDetails: {
    color: "#777777",
    fontSize: "13px",
    margin: 0,
  },
  divider: {
    borderColor: "#eeeeee",
    margin: "15px 0",
  },
  totalRow: {
    display: "flex",
    justifyContent: "space-between",
  },
  totalLabel: {
    color: "#333333",
    fontSize: "15px",
    fontWeight: "bold",
  },
  totalValue: {
    color: "#671d25",
    fontSize: "16px",
    fontWeight: "bold",
  },
  footerText: {
    color: "#555555",
    fontSize: "14px",
    lineHeight: "24px",
    marginTop: "30px",
  },
  footer: {
    backgroundColor: "#fafafa",
    padding: "15px",
    textAlign: "center",
  },
  footerSmall: {
    color: "#999999",
    fontSize: "11px",
  },
}
