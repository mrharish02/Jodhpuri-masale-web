// import {
//   validateAuthCallbackWorkflow,
//   setAuthAppMetadataWorkflow,
//   createCustomersWorkflow,
// } from "@medusajs/medusa/core-flows"

// import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

// type GoogleClaims = {
//   email?: string
//   email_verified?: boolean
//   given_name?: string
//   family_name?: string
//   name?: string
// }

// validateAuthCallbackWorkflow.hooks.authCallbackValidated(
//   async (
//     { actor_type, auth_provider, auth_identity, provider_data },
//     { container }
//   ) => {
//     if (actor_type !== "customer" || auth_provider !== "google") {
//       return
//     }

//     if (auth_identity.app_metadata?.customer_id) {
//       return
//     }

//     const claims = provider_data?.claims as GoogleClaims | undefined

//     if (!claims?.email || claims.email_verified !== true) {
//       throw new Error("Google account does not have a verified email")
//     }

//     const email = claims.email.trim().toLowerCase()

//     if (!email) {
//       throw new Error("Google account email is missing")
//     }

//     const query = container.resolve(ContainerRegistrationKeys.QUERY)

//     const { data: customers } = await query.graph({
//       entity: "customer",
//       fields: ["id", "email"],
//       filters: { email },
//     })

//     let customerId: string

//     if (customers.length > 0) {
//       customerId = customers[0].id
//     } else {
//       const firstName =
//         claims.given_name ||
//         claims.name?.trim().split(/\s+/)[0] ||
//         ""

//       const lastName =
//         claims.family_name ||
//         claims.name?.trim().split(/\s+/).slice(1).join(" ") ||
//         ""

//       const { result: createdCustomers } =
//         await createCustomersWorkflow(container).run({
//           input: {
//             customersData: [
//               {
//                 email,
//                 first_name: firstName,
//                 last_name: lastName,
//               },
//             ],
//           },
//         })

//       if (!createdCustomers.length) {
//         throw new Error("Failed to create customer for Google login")
//       }

//       customerId = createdCustomers[0].id
//     }

//     await setAuthAppMetadataWorkflow(container).run({
//       input: {
//         authIdentityId: auth_identity.id,
//         actorType: "customer",
//         value: customerId,
//       },
//     })

//     auth_identity.app_metadata = {
//       ...(auth_identity.app_metadata ?? {}),
//       customer_id: customerId,
//     }
//   }
// )



import {
  validateAuthCallbackWorkflow,
  setAuthAppMetadataWorkflow,
  createCustomersWorkflow,
  updateCustomersWorkflow,
} from "@medusajs/medusa/core-flows"

import { ContainerRegistrationKeys } from "@medusajs/framework/utils"

type GoogleClaims = {
  email?: string
  email_verified?: boolean
  given_name?: string
  family_name?: string
  name?: string
}

validateAuthCallbackWorkflow.hooks.authCallbackValidated(
  async (
    { actor_type, auth_provider, auth_identity, provider_data },
    { container }
  ) => {
    if (actor_type !== "customer" || auth_provider !== "google") {
      return
    }

    let customerId = auth_identity.app_metadata?.customer_id as
      | string
      | undefined

    // Only resolve Google claims when this identity isn't linked yet.
    if (!customerId) {
      const claims = provider_data?.claims as GoogleClaims | undefined

      if (!claims?.email || claims.email_verified !== true) {
        throw new Error("Google account does not have a verified email")
      }

      const email = claims.email.trim().toLowerCase()

      if (!email) {
        throw new Error("Google account email is missing")
      }

      const query = container.resolve(ContainerRegistrationKeys.QUERY)

      const { data: customers } = await query.graph({
        entity: "customer",
        fields: ["id", "email"],
        filters: { email },
      })

      if (customers.length > 0) {
        customerId = customers[0].id
      } else {
        const firstName =
          claims.given_name ||
          claims.name?.trim().split(/\s+/)[0] ||
          ""

        const lastName =
          claims.family_name ||
          claims.name?.trim().split(/\s+/).slice(1).join(" ") ||
          ""

        const { result: createdCustomers } =
          await createCustomersWorkflow(container).run({
            input: {
              customersData: [
                {
                  email,
                  first_name: firstName,
                  last_name: lastName,
                  has_account: true,
                },
              ],
            },
          })

        if (!createdCustomers.length) {
          throw new Error("Failed to create customer for Google login")
        }

        customerId = createdCustomers[0].id
      }

      // Link this Google identity to the resolved customer.
      await setAuthAppMetadataWorkflow(container).run({
        input: {
          authIdentityId: auth_identity.id,
          actorType: "customer",
          value: customerId,
        },
      })

      auth_identity.app_metadata = {
        ...(auth_identity.app_metadata ?? {}),
        customer_id: customerId,
      }
    }

    // Ensure both new and previously linked Google customers
    // are marked as registered accounts.
    // await updateCustomersWorkflow(container).run({
    //   input: {
    //     selector: {
    //       id: customerId,
    //     },
    //     update: {
    //       has_account: true,
    //     },
    //   },
    // })
  }
)
