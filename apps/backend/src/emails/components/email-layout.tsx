import type { ReactNode } from "react"

import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
} from "@react-email/components"

type EmailLayoutProps = {
  preview: string
  children: ReactNode
}

export default function EmailLayout({
  preview,
  children,
}: EmailLayoutProps) {
  return (
    <Html lang="en">
      <Head />

      <Preview>{preview}</Preview>

      <Body
        style={{
          backgroundColor: "#f5f5f5",
          fontFamily: "Arial, Helvetica, sans-serif",
          margin: 0,
          padding: "32px 12px",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "10px",
            maxWidth: "560px",
            margin: "0 auto",
            overflow: "hidden",
          }}
        >
          {children}
        </Container>
      </Body>
    </Html>
  )
}