import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Cookie Audit Tool – Audit Website Cookies for Compliance",
  description: "Crawl your website, detect all cookies, and generate GDPR compliance reports with violation alerts. Stay compliant for $19/mo."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="558e1db9-8a7a-4b09-8cb4-61e51de02c21"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
