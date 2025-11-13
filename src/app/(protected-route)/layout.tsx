"use client";
import Footer from "@/components/shared/Footer";
import ProtectedNavbar from "@/components/shared/ProtectedNavbar";
import { getSession, useSession } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";

// export const metadata = {
//   title: "Trade Venture",
//   description: "This is an official Application",
// };

export default async function ProtectedLayout({ children }) {
  const router = useRouter();
  const { data: session, status } = useSession({
    required: true,
    onUnauthenticated() {
      router.push("/sign-in");
    },
  });


  return (
    <>
      <ProtectedNavbar />
      {children}
      <Footer />
    </>
  );
}
