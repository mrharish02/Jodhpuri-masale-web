"use client"

import React from "react"
import { HttpTypes } from "@medusajs/types"
import AccountInfo from "../account-info"

type ProfileEmailProps = {
  customer: HttpTypes.StoreCustomer
}

const ProfileEmail: React.FC<ProfileEmailProps> = ({ customer }) => {
  return (
    <div className="w-full">
      <AccountInfo
        label="Email"
        currentInfo={customer.email || "No email added"}
        isEditable={false}
        isSuccess={false}
        isError={false}
        data-testid="account-email-editor"
      />
      <p className="text-sm text-gray-500 mt-2">
        Your registered email address cannot currently be changed.
        Contact support if you need assistance.
      </p>
    </div>
  )
}

export default ProfileEmail
