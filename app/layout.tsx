import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/navbar/footer";
// import About from "@/app/about/page";
// import ContactPage from "@/app/contact/page";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portofolio-Hairul",
  description: "Portofolio Hairul Azmi",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${raleway.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        {/* <About />
        <ContactPage /> */}
        <Footer />
      </body>
    </html>
  );
}
