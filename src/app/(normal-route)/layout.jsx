import Navbar from "../../components/shared/Navbar";
import Footer from "../../components/shared/Footer";
import { cookies } from "next/headers";


export const metadata = {
  title: "Trade Venture",
  description: "This is an official Application",
};

export default function RootLayout({ children }) {
  const cookieStore = cookies();
  
  const pageId = cookieStore.get("next-page")?.value;

  return (
    <>
      {
        pageId !== "role-selection" && (
          <Navbar />
        )
      }
      {children}
     { pageId !== "role-selection" && (<Footer />)}
    </>
  );
}
