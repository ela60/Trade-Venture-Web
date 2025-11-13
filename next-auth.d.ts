import type { User, UserObject } from "next-auth";
import type { Token } from "next-auth/jwt";

declare module "next-auth" {
  export interface UserObject {
    id: string;
    user_id?: string;
    name: string;
    email: string;
    role:string
    is_staff?: boolean;
    is_superuser?: boolean;
  }
  /**
   * The shape of the user object returned in the OAuth providers' `profile` callback,
   * or the second parameter of the `session` callback, when using a database.
   */
  export interface User extends UserObject {
    
    accessToken: string;
    refreshToken: string;
    provider: string;
  }
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  export interface Session extends User {
    expires: string;
  }
}

declare module "next-auth/jwt" {
  export interface RefreshedToken {
    accessToken: string;
  }
  export interface Token extends RefreshedToken {
    refreshToken: string;
  }
  /**
   * Returned by the `jwt` callback and `getToken`, when using JWT sessions
   */
  export interface JWT extends User {
    iat: number;
    jti: string;
  }
  export interface DecodedJWT extends UserObject {
    token_type: string;
    exp: number;
    iat: number;
    jti: string;
  }
}