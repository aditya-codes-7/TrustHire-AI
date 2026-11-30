import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrustHire AI — Don't Trust Every Offer. Verify Before You Apply.",
  description:
    "AI-powered career and opportunity protection platform helping college students, freshers, and job seekers detect suspicious internships, job offers, and recruitment scams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#040b1a] text-slate-100 cyber-grid-bg">
        {children}
      </body>
    </html>
  );
}
