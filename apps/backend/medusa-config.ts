import { loadEnv, defineConfig, ContainerRegistrationKeys, Modules } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET,
      cookieSecret: process.env.COOKIE_SECRET,

      authMethodsPerActor: {
        user: ["emailpass"],
        customer: ["emailpass", "google"],
      },

      authVerificationsPerActor: {
        customer: [
          {
            entity_type: "email",
            auth_provider: "emailpass",
          },
        ],
      },
    }
  },

  modules: [
    {
      resolve: "@medusajs/medusa/auth",
      dependencies: [
        ContainerRegistrationKeys.LOGGER,
        Modules.CACHING,
        Modules.LOCKING,
      ],
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/auth-emailpass",
            id: "emailpass",
          },
          {
            resolve: "@medusajs/medusa/auth-google",
            id: "google",
            options: {
              clientId: process.env.GOOGLE_CLIENT_ID,
              clientSecret: process.env.GOOGLE_CLIENT_SECRET,
              callbackUrl: process.env.GOOGLE_CALLBACK_URL,
            },
          },
        ],
      },
    },
    
    {
      resolve: "@medusajs/medusa/notification",
      options: {
        providers: [
          {
            resolve: "./src/modules/gmail",
            id: "gmail",
            options: {
              channels: ["email"],
              user: process.env.GMAIL_USER,
              app_password: process.env.GMAIL_APP_PASSWORD,
              from: process.env.GMAIL_FROM,
            },
          },
        ],
      },
    },
  ]
})
