import { Button } from "@react-email/components"

type Props = {
  href: string
  children: string
}

export default function EmailButton({
  href,
  children,
}: Props) {
  return (
    <Button
      href={href}
      style={{
        backgroundColor: "#671d25",
        borderRadius: "6px",
        color: "#ffffff",
        display: "inline-block",
        fontSize: "15px",
        fontWeight: "bold",
        padding: "14px 28px",
        textDecoration: "none",
      }}
    >
      {children}
    </Button>
  )
}