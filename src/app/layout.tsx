import { Inter } from "next/font/google";
import "./globals.css";
import { TanStackProvider } from "@/providers";




const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Trade Venture",
  description: "This is an official Application",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <TanStackProvider>
          {children}
        </TanStackProvider>

        
      </body>
    </html>
  );
}
