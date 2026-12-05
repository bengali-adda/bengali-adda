import { Auth0Client } from "@auth0/nextjs-auth0/server";

// Reads AUTH0_DOMAIN, AUTH0_CLIENT_ID, AUTH0_CLIENT_SECRET, AUTH0_SECRET and
// APP_BASE_URL from the environment. APP_BASE_URL is only set locally
// (.env.local); on Vercel the SDK infers it from the deployment.
export const auth0 = new Auth0Client({
  authorizationParameters: {
    scope: "openid profile email",
  },
});
