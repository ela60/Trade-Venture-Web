import {jwtDecode} from "jwt-decode";
import {baseURl} from "@/config";
import type { User } from "next-auth";
import type { DecodedJWT, JWT, RefreshedToken, Token } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";

const debugLog = (context: string, data: any) => {
  console.log(`[AUTH-DEBUG][${context}][${new Date().toISOString()}]`, data);
};

const errorLog = (context: string, error: any) => {
  console.error(`[AUTH-ERROR][${context}][${new Date().toISOString()}]`, {
    message: error.message,
    stack: error.stack,
    details: error,
  });
};

async function refreshAccessToken(token: JWT): Promise<JWT | null> {
  try {
    const res = await fetch(
      `${baseURl}/api/v1/auth/jwt/refresh/`,
      {
        method: "POST",
        body: JSON.stringify({ refreshToken: token.refreshToken }),
        headers: { "Content-Type": "application/json" },
      }
    );
    debugLog("refreshAccessToken", res);
    const data = await res.json()
    debugLog("refreshData", data);
    if (!data.success) {
      return {
        ...token,
        error: "RefreshAccessTokenError",
        data: data,
      }
    }
    const refreshedToken: RefreshedToken = data?.data;


    if (res.status !== 200) throw refreshedToken;

    const decode_data: DecodedJWT = jwtDecode(refreshedToken.accessToken);
    debugLog("decodedRefreshData", decode_data);

   const newRes= {
      ...token,
      ...refreshedToken,
      exp:decode_data?.exp,
    };
    debugLog("newTokenAfterRefresh", newRes);
    return newRes;
  } catch (error) {
    errorLog("refreshAccessToken", error);
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

export const authOptions:any = {
  session: { 
    strategy: "jwt",   
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },
  // https://next-auth.js.org/configuration/providers/oauth
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. 'Sign in with...')
      name: "Express JS API",
      // The credentials is used to generate a suitable form on the sign in page.
      // You can specify whatever fields you are expecting to be submitted.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "eg. jane_doe@gmail.com",
        },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // You need to provide your own logic here that takes the credentials
        // submitted and returns either a object representing a user or value
        // that is false/null if the credentials are invalid.
        // e.g. return { id: 1, name: 'J Smith', email: 'jsmith@example.com' }
        // You can also use the `req` object to obtain additional parameters
        // (i.e., the request IP address)
        debugLog("authorize-credentials", credentials);
        try {
          const res = await fetch(
            `${baseURl}/api/v1/auth/jwt/create/`,
            {
              method: "POST",
              body: JSON.stringify({
                 email: credentials?.email,
                 password: credentials?.password,
                }),
              headers: { "Content-Type": "application/json" },
            }
          );
          const response = await res.json();
          debugLog("authorize-response", response);
          if (!response.success){
             throw new Error(response.message);
          }
          const {accessToken, refreshToken, user} = response.data;
          const data = {
            accessToken,
            refreshToken,
            user,
          };
          const token: Token = data;

          if (res.status !== 200) throw token;
          
         const {
            name,
            email,
            id,
            exp,
            role,
            is_superuser,
            is_staff,
          }: DecodedJWT = jwtDecode(token.accessToken);
          
          debugLog("authorize-decodedToken", {
            name,
            email,
            id,
            exp,
            role,
            is_superuser,
            is_staff
          });

          return {
              name,
              email,
              id,
              user_id: id,
              role: user.role,
              accessToken: token.accessToken,
              refreshToken: token.refreshToken,
              is_staff,
              is_superuser,
              provider: "credentials",
            } as User;
        } catch (error) {
          errorLog("authorize", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      // initial signin
      debugLog("jwt-callback", { token, user, account });
      if (user && account) {
        return user as JWT;
      }

      // Return previous token if the access token has not expired
      if (Date.now()/1000 < token.exp) {
        debugLog("jwt-tokenNotExpired", { tokenExp: token.exp, currentTime: Date.now()/1000 });
        return token;
      }

      debugLog("jwt-tokenExpired", { tokenExp: token.exp, currentTime: Date.now()/1000 });
      // refresh token
      return (await refreshAccessToken(token)) as JWT;
    },
    async session({ session, token }) {
      debugLog("session-callback", { session, token });
      session.accessToken = token.accessToken;
      session.exp = token.exp;
      session.refreshToken = token.refreshToken;
      session.user = {
        ...session.user, // Preserve any existing user properties
        id: token.id,
        name: token.name,
        email: token.email,
        is_staff: token.is_staff,
        is_superuser: token.is_superuser,
      };
      debugLog("session-updated", session);
      return session;
    }
  },
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === "production"
        ? "__Secure-next-auth.session-token"
        : "next-auth.session-token",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
        domain: process.env.NEXTAUTH_URL ? new URL(process.env.NEXTAUTH_URL).hostname : undefined,
      },
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: true,
};