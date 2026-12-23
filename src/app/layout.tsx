import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Anandan Rajendran - Data Engineer";
const description =
  "Data Engineer in Kochi building warehouses, pipelines and dashboards with ClickHouse, Snowflake, Airflow and dbt.";

// The preview image comes from opengraph-image.tsx.
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", siteName: "Anandan Rajendran", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth" // Page changes jump to the top instead of smooth-scrolling there.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
