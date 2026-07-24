import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kamlesh-mundel-biodata.vercel.app"),
  title: "Kamlesh Mundel — Marriage Biodata",
  description: "Official marriage biodata of Kamlesh Mundel, Software Engineer from Ahmedabad, Gujarat.",
  keywords: ["Kamlesh Mundel", "Marriage Biodata", "Biodata", "Software Engineer", "Ahmedabad", "Dadhich Brahman"],
  authors: [{ name: "Kamlesh Mundel" }],
  openGraph: {
    title: "Kamlesh Mundel — Marriage Biodata",
    description: "Official marriage biodata of Kamlesh Mundel. Click to view personal, family, and community details.",
    siteName: "Kamlesh Mundel Biodata",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 1200,
        alt: "Kamlesh Mundel — Marriage Biodata",
      },
    ],
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamlesh Mundel — Marriage Biodata",
    description: "Official marriage biodata of Kamlesh Mundel. Click to view details.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.className}>
      <body>{children}</body>
    </html>
  );
}
