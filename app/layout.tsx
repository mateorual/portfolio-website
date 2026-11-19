import type { Metadata } from "next";
import "./globals.css";
import StarsCanvas from "@/components/main/StarBackground";
import Navbar from "@/components/main/Navbar";
import Footer from "@/components/main/Footer";

const siteTitle = "Mateo Ruiz Alvarez | Data Science, Machine Learning & Quantitative Finance";
const siteDescription =
  "Portfolio of Mateo Ruiz Alvarez, M.Sc. in Artificial Intelligence (FAU Erlangen-Nürnberg). Projects in machine learning, data science, AI applications, and quantitative finance.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mateoruizal.com"),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: "Mateo Ruiz Alvarez", url: "https://mateoruizal.com" }],
  keywords: [
    "Mateo Ruiz Alvarez",
    "Data Scientist",
    "Machine Learning",
    "Quantitative Finance",
    "Artificial Intelligence",
    "FAU Erlangen-Nürnberg",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Mateo Ruiz Alvarez",
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mateo Ruiz Alvarez: Data Science, Machine Learning & Quantitative Finance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className="bg-[#030014] overflow-y-scroll overflow-x-hidden"
      >
        <StarsCanvas />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
